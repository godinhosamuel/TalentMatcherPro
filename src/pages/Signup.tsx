import React, { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import { CognitoUserAttribute } from 'amazon-cognito-identity-js';
import userPool from '../config/cognitoConfig'; 
import { useNavigate } from 'react-router-dom';

const Signup: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [resume, setResume] = useState<File | null>(null);

  // Field-level errors
  const [usernameError, setUsernameError] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  const [confirmPasswordError, setConfirmPasswordError] = useState<string>('');
  const [resumeError, setResumeError] = useState<string>('');
  const [generalError, setGeneralError] = useState<string>('');

  const navigate = useNavigate();
  const [canSubmit, setCanSubmit] = useState<boolean>(false);

  useEffect(() => {
    const usernameValid = username.trim() !== '';
    const emailValid = email.trim() !== '';
    const passwordValid = password !== '';
    const confirmPasswordValid = confirmPassword !== '';
    const resumeValid = resume !== null;

    setCanSubmit(
      usernameValid && 
      emailValid && 
      passwordValid && 
      confirmPasswordValid && 
      resumeValid
    );
  }, [username, email, password, confirmPassword, resume]);


  // Regex for password strength validation:
  // - Minimum 8 characters
  // - At least one uppercase letter
  // - At least one lowercase letter
  // - At least one digit
  // - At least one special character !@#$%^&*
  const passwordStrengthRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Reset errors on submit
    setUsernameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setResumeError('');
    setGeneralError('');

    let hasError = false;

    if (!username.trim()) {
      setUsernameError('Username is required.');
      hasError = true;
    }

    if (!email.trim()) {
      setEmailError('Email is required.');
      hasError = true;
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      setEmailError('Invalid email format.');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Password is required.');
      hasError = true;
    } else if (!passwordStrengthRegex.test(password)) {
      setPasswordError('Password must be at least 8 characters and include uppercase, lowercase, number, and special character.');
      hasError = true;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password.');
      hasError = true;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
      hasError = true;
    }

    if (!resume) {
      setResumeError('Please upload your resume.');
      hasError = true;
    }

    if (hasError) {
      return; // Stop submission if any validation failed
    }

    const attributeList: CognitoUserAttribute[] = [
      new CognitoUserAttribute({ Name: 'email', Value: email }),
      new CognitoUserAttribute({ Name: 'preferred_username', Value: username }),
    ];

    userPool.signUp(email, password, attributeList, [], async (err, result) => {
      if (err) {
        setGeneralError(err.message || 'Sign up failed');
        return;
      }

      const user = result?.user;
      if (!user) {
        setGeneralError('User creation failed');
        return;
      }

      try {
        if (resume) {
          const filename = resume.name;
          const apiUrl = 'https://6h363ovoyg.execute-api.us-east-1.amazonaws.com/generate-upload-url';

          // 1. Get signed URL from Lambda via API Gateway
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ filename, userEmail: email }),
          });
          if (!response.ok) throw new Error('Failed to get signed URL');

          const { uploadURL } = await response.json();

          // 2. Upload the resume file to S3 via PUT
          const uploadResponse = await fetch(uploadURL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/pdf' },
            body: resume,
          });
          if (!uploadResponse.ok) throw new Error('Failed to upload file to S3');
        }

        alert('Signup successful! Check your email to confirm.');
        navigate('/confirm', { state: { email } });

      } catch (uploadError: any) {
        setGeneralError('Signup successful, but resume upload failed: ' + uploadError.message);
      }
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setResumeError('');
    if (e.target.files && e.target.files.length > 0) {
      setResume(e.target.files[0]);
    } else {
      setResume(null);
    }
  };

  return (
    <div className="h-full flex-grow flex items-center justify-center p-14 relative overflow-hidden">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Sign up</h2>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              Username <span className="text-red-500">*</span>
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                usernameError ? 'border-red-500' : 'border-gray-300'
              }`}
              aria-describedby="username-error"
              aria-invalid={!!usernameError}
            />
            {usernameError && <p id="username-error" className="text-red-600 text-xs mt-1">{usernameError}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                emailError ? 'border-red-500' : 'border-gray-300'
              }`}
              aria-describedby="email-error"
              aria-invalid={!!emailError}
            />
            {emailError && <p id="email-error" className="text-red-600 text-xs mt-1">{emailError}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                passwordError ? 'border-red-500' : 'border-gray-300'
              }`}
              aria-describedby="password-error"
              aria-invalid={!!passwordError}
            />
            {passwordError && <p id="password-error" className="text-red-600 text-xs mt-1">{passwordError}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                confirmPasswordError ? 'border-red-500' : 'border-gray-300'
              }`}
              aria-describedby="confirmPassword-error"
              aria-invalid={!!confirmPasswordError}
            />
            {confirmPasswordError && <p id="confirmPassword-error" className="text-red-600 text-xs mt-1">{confirmPasswordError}</p>}
          </div>

          <div>
            <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-1">
              Upload Resume (PDF) <span className="text-red-500">*</span>
            </label>
            <input
              id="resume"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className={`block w-full text-sm text-gray-900 border rounded-md cursor-pointer bg-gray-50 focus:outline-none focus:border-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 ${
                resumeError ? 'border-red-500' : 'border-gray-300'
              }`}
              aria-describedby="resume-error"
              aria-invalid={!!resumeError}
            />
            {resumeError && <p id="resume-error" className="text-red-600 text-xs mt-1">{resumeError}</p>}
          </div>

          {generalError && <p className="text-red-600 text-sm mt-2 text-center">{generalError}</p>}

          <button
            type="submit"
            disabled={!canSubmit}
            className={`w-full px-4 py-2 text-sm font-bold text-white rounded-xl shadow-lg flex items-center justify-center transition-all duration-200 transform ${
              canSubmit
                ? 'bg-gradient-to-r from-blue-400 to-blue-700 hover:from-blue-600 hover:to-blue-800 hover:shadow-xl hover:scale-105'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;