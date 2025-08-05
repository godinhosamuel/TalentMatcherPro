import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Book, Check, Upload, Settings, Save } from 'lucide-react';

interface ProfilePageProps {
  userEmail: string;
}

const ProfilePage = ({ userEmail }: ProfilePageProps) => {
  const [userData, setUserData] = useState<any | null>(null); // start with null until loaded
  const [activeTab, setActiveTab] = useState<'profile' | 'skills' | 'experience' | 'education' | 'settings'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(userData);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  
  const formatDate = (dateStr: string | undefined): string => {
    if (!dateStr) return '';

    const shortYearRegex = /^([A-Za-z]{3})\s*'(\d{2})$/;
    const match = dateStr.match(shortYearRegex);
    if (match) {
      const monthStr = match[1];
      const yearShort = match[2];
      const yearFull = 2000 + parseInt(yearShort, 10);
      const dateObj = new Date(`${monthStr} 1, ${yearFull}`);
      if (!isNaN(dateObj.getTime())) {
        return dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
      }
    }

    const dateObj = new Date(dateStr);
    if (!isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    }

    return dateStr;
  };

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await fetch('https://3zfthcv93k.execute-api.us-east-1.amazonaws.com/GetResumeMetadata', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: userEmail }),
          mode: 'cors' 
        });

        const data = await response.json();
        console.log('Response:', data);
        if (data && data.data && data.data.length > 0) {
          const resumeData = data.data[0];

          const formattedUserData = {
            email: userEmail,
            phone: resumeData.phone || '',
            location: resumeData.address_location || '',
            skills: resumeData.skills || [],
            name: resumeData.name || 'Name Not Available',
            experience: resumeData.experience?.map((exp: any, idx: number) => {
              const end = (exp.end_date || '').toLowerCase();
              const isCurrent = !end || end.includes('present') || end.includes('ongoing');
              return {
                id: idx + 1,
                company: exp.company,
                position: exp.position,
                startDate: exp.startDate || '',
                endDate: exp.endDate || '',
                current: isCurrent,
                description: exp.description || ''
              };
            }) || [],

            education: resumeData.education?.map((edu: any, idx: number) => ({
              id: idx + 1,
              institution: edu.institution,
              degree: edu.degree,
              startDate: edu.startDate || '',
              endDate: edu.endDate || '',
              description: edu.field || ''
            })) || [],

            profileComplete: 80
          };

          setUserData(formattedUserData);
          setEditedData(formattedUserData);
        }
      } catch (error) {
        console.error('Error loading profile:', error);
      }
    };

    fetchProfileData();
  }, [userEmail]);


  const [newExperience, setNewExperience] = useState({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });
  
  const [newEducation, setNewEducation] = useState({
    institution: '',
    degree: '',
    startDate: '',
    endDate: '',
    description: ''
  });
  
  const handleEditToggle = () => {
    if (isEditing) {
      setEditedData(userData);
    }
    setIsEditing(!isEditing);
    setSaveSuccess(false);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedData({ ...editedData, [name]: value });
  };
  
  const handleSaveProfile = async () => {
    try {
      const response = await fetch('https://40doym3rx2.execute-api.us-east-1.amazonaws.com/UpdateUserProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: userData.email, // key, not editable
          phone: editedData.phone,
          location: editedData.location,
          skills: editedData.skills,
          experience: editedData.experience,
          education: editedData.education
        })
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const result = await response.json();
      console.log('Updated successfully:', result);

      setUserData(editedData);
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } 
    catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    }
  };

  
  const handleAddSkill = () => {
    if (newSkill.trim() && !editedData.skills.includes(newSkill.trim())) {
      setEditedData({
        ...editedData,
        skills: [...editedData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };
  
  // const handleRemoveSkill = (skill: string) => {
  //   setEditedData({
  //     ...editedData,
  //     skills: editedData.skills.filter(s => s !== skill)
  //   });
  // };
  const handleRemoveSkill = (skillToRemove: string) => {
    setEditedData({
      ...editedData,
      skills: editedData.skills.filter((s: string) => s !== skillToRemove)
    });
  };
  
  const handleNewExperienceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setNewExperience({
      ...newExperience,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    });
  };
  
  const handleCurrentJobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isCurrent = e.target.checked;
    setNewExperience({
      ...newExperience,
      current: isCurrent,
      endDate: isCurrent ? '' : newExperience.endDate
    });
  };
  
  const handleAddExperience = () => {
    if (newExperience.company && newExperience.position && newExperience.startDate) {
      const newId = Math.max(0, ...editedData.experience.map((exp: any) => exp.id)) + 1;
      setEditedData({
        ...editedData,
        experience: [
          {
            id: newId,
            ...newExperience
          },
          ...editedData.experience
        ]
      });
      setNewExperience({
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      });
    }
  };
  
  const handleRemoveExperience = (id: number) => {
    setEditedData({
      ...editedData,
      experience: editedData.experience.filter((exp: any) => exp.id !== id)
    });
  };
  
  const handleNewEducationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewEducation({
      ...newEducation,
      [name]: value
    });
  };
  
  const handleAddEducation = () => {
    if (newEducation.institution && newEducation.degree && newEducation.startDate) {
      const newId = Math.max(0, ...editedData.education.map((edu: any) => edu.id)) + 1;
      setEditedData({
        ...editedData,
        education: [
          {
            id: newId,
            ...newEducation
          },
          ...editedData.education
        ]
      });
      setNewEducation({
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
        description: ''
      });
    }
  };
  
  const handleRemoveEducation = (id: number) => {
    setEditedData({
      ...editedData,
      education: editedData.education.filter((edu: any) => edu.id !== id)
    });
  };

  if (!userData || !editedData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 h-32"></div>
        <div className="px-6 py-5 relative">
          <div className="sm:flex sm:items-center sm:justify-between">
            <div className="sm:flex sm:space-x-5">
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="absolute -top-24 h-24 w-24 rounded-full border-4 border-white bg-primary-100 flex items-center justify-center">
                    <User className="h-12 w-12 text-primary-600" />
                    {isEditing && (
                      <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center">
                        <Upload className="h-6 w-6 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-10 sm:mt-0 sm:pt-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  {/* {userData.firstName} {userData.lastName} */}
                  {editedData.name}
                </h1>
                <p className="text-sm text-gray-500">{userData.title}</p>
              </div>
            </div>
            <div className="mt-5 sm:mt-0 flex justify-end">
              <button
                onClick={handleEditToggle}
                className={`flex items-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 ${
                  isEditing
                    ? 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    : 'border-transparent bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isEditing ? (
                  <>Cancel</>
                ) : (
                  <>
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </>
                )}
              </button>
              
              {isEditing && (
                <button
                  onClick={handleSaveProfile}
                  className="ml-3 flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </button>
              )}
            </div>
          </div>
          
          {/* Tabs Navigation */}
          <div className="border-t border-gray-200 padding-y-4 mt-6">
            <div className="flex overflow-x-auto">
              <button 
                onClick={() => setActiveTab('profile')}
                className={`flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'profile' 
                    ? 'border-primary-600 text-primary-700' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Profile
              </button>
              <button 
                onClick={() => setActiveTab('skills')}
                className={`flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'skills' 
                    ? 'border-primary-600 text-primary-700' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Skills
              </button>
              <button 
                onClick={() => setActiveTab('experience')}
                className={`flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'experience' 
                    ? 'border-primary-600 text-primary-700' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Experience
              </button>
              <button 
                onClick={() => setActiveTab('education')}
                className={`flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'education' 
                    ? 'border-primary-600 text-primary-700' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Education
              </button>
              {/* <button 
                onClick={() => setActiveTab('settings')}
                className={`flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'settings' 
                    ? 'border-primary-600 text-primary-700' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Settings
              </button> */}
            </div>
          </div>
        </div>
        
        {saveSuccess && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-md">
            <div className="flex items-center">
              <Check className="h-5 w-5 text-green-500 mr-3" />
              <span className="text-green-800">Profile updated successfully!</span>
            </div>
          </div>
        )}
        
        {/* Profile Tab Content */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
            
            {isEditing ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={editedData.phone || ''}
                      onChange={handleInputChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      value={editedData.location || ''}
                      onChange={handleInputChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-medium uppercase tracking-wider text-gray-500">Contact Information</h3>
                    <div className="mt-3 space-y-3">
                      <div className="flex items-start">
                        <Mail className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{userData.email}</p>
                          <p className="text-xs text-gray-500">Email</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Phone className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{userData.phone}</p>
                          <p className="text-xs text-gray-500">Phone</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{userData.location}</p>
                          <p className="text-xs text-gray-500">Location</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Skills Tab Content */}
        {activeTab === 'skills' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
            </div>
            
            {isEditing && (
              <div className="mb-6">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill (e.g., JavaScript, AWS, Project Management)"
                    className="flex-1 block px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                  />
                  <button
                    onClick={handleAddSkill}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    Add
                  </button>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Press Enter to add multiple skills quickly
                </p>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2">
              {/* {editedData.skills.map((skill: string) => (
                <div 
                  key={skill}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                    isEditing 
                      ? 'bg-gray-100 text-gray-800' 
                      : 'bg-primary-50 text-primary-700'
                  }`}
                >
                  {skill}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-1 text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      &times;
                    </button>
                  )}
                </div>
              ))} */}
              {editedData.skills.map((skill: string) => (
                <div
                  key={skill}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                    isEditing
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-primary-50 text-primary-700'
                  }`}
                >
                  {skill}
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-1 text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      &times;
                    </button>
                  )}
                </div>
              ))}
              
              {!isEditing && editedData.skills.length === 0 && (
                <p className="text-sm text-gray-500">No skills added yet.</p>
              )}
            </div>
          </div>
        )}

        {/* Experience Tab Content */}
        {activeTab === 'experience' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Work Experience</h2>
            </div>
            
            {isEditing && (
              <div className="mb-8 border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Experience</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
                        Job Title*
                      </label>
                      <input
                        id="position"
                        name="position"
                        type="text"
                        value={newExperience.position}
                        onChange={handleNewExperienceChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Company*
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={newExperience.company}
                        onChange={handleNewExperienceChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="flex-1">
                      <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date*
                      </label>
                      <input
                        id="startDate"
                        name="startDate"
                        type="month"
                        value={newExperience.startDate}
                        onChange={handleNewExperienceChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </div>
                    <div className="flex-1">
                      <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        id="endDate"
                        name="endDate"
                        type="month"
                        value={newExperience.endDate}
                        onChange={handleNewExperienceChange}
                        disabled={newExperience.current}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm disabled:bg-gray-100 disabled:text-gray-500"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      id="current"
                      name="current"
                      type="checkbox"
                      checked={newExperience.current}
                      onChange={handleCurrentJobChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label htmlFor="current" className="ml-2 block text-sm text-gray-700">
                      I currently work here
                    </label>
                  </div>
                  
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={3}
                      value={newExperience.description}
                      onChange={handleNewExperienceChange}
                      placeholder="Describe your responsibilities and achievements"
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <button
                      onClick={handleAddExperience}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                      Add Experience
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-6">
              {editedData.experience.length > 0 ? (
                editedData.experience.map((exp: any) => (
                  <div key={exp.id} className="border-b border-gray-200 last:border-b-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <Briefcase className="h-4 w-4 mr-1 text-gray-400" />
                          {exp.company}
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                          {/* {formatDate(exp.startDate)} */}
                        </div>
                      </div>
                      {isEditing && (
                        <button
                          onClick={() => handleRemoveExperience(exp.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                    {exp.description && (
                      <p className="mt-3 text-sm text-gray-600">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No work experience added yet.</p>
              )}
            </div>
          </div>
        )}

        {/* Education Tab Content */}
        {activeTab === 'education' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Education</h2>
            </div>
            
            {isEditing && (
              <div className="mb-8 border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Education</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="institution" className="block text-sm font-medium text-gray-700 mb-1">
                      Institution*
                    </label>
                    <input
                      id="institution"
                      name="institution"
                      type="text"
                      value={newEducation.institution}
                      onChange={handleNewEducationChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="degree" className="block text-sm font-medium text-gray-700 mb-1">
                      Degree*
                    </label>
                    <input
                      id="degree"
                      name="degree"
                      type="text"
                      value={newEducation.degree}
                      onChange={handleNewEducationChange}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eduStartDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date*
                      </label>
                      <input
                        id="eduStartDate"
                        name="startDate"
                        type="month"
                        value={newEducation.startDate}
                        onChange={handleNewEducationChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="eduEndDate" className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        id="eduEndDate"
                        name="endDate"
                        type="month"
                        value={newEducation.endDate}
                        onChange={handleNewEducationChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="eduDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      id="eduDescription"
                      name="description"
                      rows={3}
                      value={newEducation.description}
                      onChange={handleNewEducationChange}
                      placeholder="Describe your field of study, achievements, etc."
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <button
                      onClick={handleAddEducation}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                      Add Education
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-6">
              {editedData.education.length > 0 ? (
                editedData.education.map((edu: any) => (
                  <div key={edu.id} className="border-b border-gray-200 last:border-b-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{edu.degree}</h3>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <Book className="h-4 w-4 mr-1 text-gray-400" />
                          {edu.institution}
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                          {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                          {/* {formatDate(edu.startDate)} */}
                        </div>
                      </div>
                      {isEditing && (
                        <button
                          onClick={() => handleRemoveEducation(edu.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                    {edu.description && (
                      <p className="mt-3 text-sm text-gray-600">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No education added yet.</p>
              )}
            </div>
          </div>
        )}

        {/* Settings Tab Content */}
        {/* {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Email Notifications</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input id="job-matches" name="job-matches" type="checkbox" defaultChecked className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="job-matches" className="font-medium text-gray-700">
                        Job Matches
                      </label>
                      <p className="text-gray-500">
                        Receive notifications when new jobs match your profile.
                      </p>
                    </div>
                  </div>
                                <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="profile-views"
                    name="profile-views"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="profile-views" className="font-medium text-gray-700">
                    Profile Views
                  </label>
                  <p className="text-gray-500">
                    Get notified when recruiters view your profile.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="messages"
                    name="messages"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="messages" className="font-medium text-gray-700">
                    Messages
                  </label>
                  <p className="text-gray-500">
                    Receive email notifications for new messages.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Privacy Settings</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="profile-visibility"
                    name="profile-visibility"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="profile-visibility" className="font-medium text-gray-700">
                    Profile Visibility
                  </label>
                  <p className="text-gray-500">
                    Make your profile visible to recruiters and companies.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="contact-info"
                    name="contact-info"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="contact-info" className="font-medium text-gray-700">
                    Contact Information
                  </label>
                  <p className="text-gray-500">
                    Allow recruiters to see your contact information directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Account Security</h3>
            <div className="space-y-4">
              <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                Change Password
              </button>
              
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 ml-3">
                Enable Two-Factor Authentication
              </button>
            </div>
          </div>
          
          <div className="pt-5 border-t border-gray-200">
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    )} */}
  </div>
</div>
);
};

export default ProfilePage;
                

