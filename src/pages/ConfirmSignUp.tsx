import React, { useState, FormEvent } from 'react';
import { CognitoUser } from 'amazon-cognito-identity-js';
import userPool from '../config/cognitoConfig'; 
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const ConfirmSignUp: React.FC = () => {
  const location = useLocation();
  const state = location.state as { email?: string };
  const [email, setEmail] = useState<string>(state?.email || '');
  const [code, setCode] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();

  const user = new CognitoUser({
    Username: email,
    Pool: userPool,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!code.trim()) {
      setError('Please enter the confirmation code.');
      return;
    }

    setError('');
    setMessage('');

    user.confirmRegistration(code, true, (err, result) => {
      if (err) {
        setError(err.message || 'Confirmation failed');
        return;
      }
      alert('Account confirmed!');
      navigate('/login');
      console.log('Confirmation result:', result);
    });
  };

  const handleResendCode = () => {
    setError('');
    setMessage('');

    user.resendConfirmationCode((err, result) => {
      if (err) {
        setError(err.message || 'Failed to resend confirmation code');
        return;
      }
      setMessage('A new confirmation code has been sent to your email.');
      console.log('Resend code result:', result);
    });
  };

  return (
    <div className="h-full flex-grow flex items-center justify-center bg-gray-100 p-4 relative overflow-hidden">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full z-10 relative">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Confirm Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="confirm-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="confirm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="confirmation-code" className="block text-sm font-medium text-gray-700 mb-1">
              Confirmation Code
            </label>
            <input
              id="confirmation-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          {message && <p className="text-green-600 text-sm mt-2">{message}</p>}

          <button
            type="submit"
            className="w-full px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-blue-400 to-blue-700 hover:from-blue-600 hover:to-blue-800 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center"
          >
            Confirm
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-700 mb-2">Didn't receive a code?</p>
          <button
            onClick={handleResendCode}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            type="button"
          >
            Resend Confirmation Code
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmSignUp;