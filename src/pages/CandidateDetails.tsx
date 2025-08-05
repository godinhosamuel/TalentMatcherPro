import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, MapPin, Mail, Phone, Briefcase, GraduationCap, Calendar, Clock, Download, Star, MessageCircle, Award, Check, Linkedin as LinkedIn, Github, Globe, ChevronLeft } from 'lucide-react';

// Mock data for demonstration
const mockSkills = [
  { name: 'React', level: 90 },
  { name: 'TypeScript', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'AWS', level: 75 },
  { name: 'GraphQL', level: 70 },
  { name: 'Docker', level: 65 },
];

const mockExperience = [
  {
    company: 'Tech Solutions Inc.',
    position: 'Senior Frontend Developer',
    duration: 'Jan 2020 - Present',
    description: 'Led the frontend development team in building responsive web applications using React, TypeScript, and GraphQL. Implemented CI/CD pipelines and improved performance by 40%.'
  },
  {
    company: 'Web Innovators',
    position: 'Frontend Developer',
    duration: 'Mar 2018 - Dec 2019',
    description: 'Developed UI components and integrated RESTful APIs. Collaborated with UX designers to implement responsive designs. Used React, Redux, and Node.js.'
  },
  {
    company: 'Digital Agency XYZ',
    position: 'Junior Developer',
    duration: 'Jun 2016 - Feb 2018',
    description: 'Built and maintained client websites. Implemented responsive designs and ensured cross-browser compatibility. Used HTML, CSS, JavaScript, and jQuery.'
  }
];

const mockEducation = [
  {
    institution: 'University of Technology',
    degree: 'Master of Computer Science',
    duration: '2014 - 2016',
    description: 'Specialized in Web Technologies and Distributed Systems. Thesis on "Scalable Architecture for Real-time Web Applications".'
  },
  {
    institution: 'State University',
    degree: 'Bachelor of Science in Computer Science',
    duration: '2010 - 2014',
    description: 'Graduated with honors. Coursework included Data Structures, Algorithms, Database Systems, and Software Engineering.'
  }
];

const CandidateDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'overview' | 'resume' | 'notes'>('overview');
  
  // Assuming we'd normally fetch candidate data based on the ID
  const candidateId = id || 'unknown';
  const candidateName = `Candidate ${candidateId.split('-')[1] || '1'}`;
  const matchPercentage = 95;
  
  return (
    <div className="space-y-8">
      {/* Back Button */}
      <div>
        <Link 
          to="/search" 
          className="inline-flex items-center text-primary-600 hover:text-primary-800"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          Back to Search Results
        </Link>
      </div>
      
      {/* Candidate Header */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-primary-900 h-32"></div>
        <div className="px-6 py-5 relative">
          <div className="flex flex-col sm:flex-row">
            <div className="absolute -top-16 h-32 w-32 rounded-xl bg-white p-1 shadow-md">
              <div className="h-full w-full bg-primary-100 rounded-lg flex items-center justify-center">
                <User className="h-16 w-16 text-primary-600" />
              </div>
            </div>
            
            <div className="pt-16 sm:pt-0 sm:pl-40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{candidateName}</h1>
                  <p className="text-gray-600">Senior Frontend Developer</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                      San Francisco, CA (Remote)
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-1 text-gray-400" />
                      5+ years experience
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                      Available Immediately
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 sm:mt-0 flex flex-col sm:items-end">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-medium">
                    <Check className="h-4 w-4 mr-1" />
                    {matchPercentage}% Match
                  </div>
                  <div className="mt-2 flex space-x-2">
                    <button className="btn btn-outline text-sm py-1 flex items-center">
                      <Download className="h-4 w-4 mr-1" />
                      Download CV
                    </button>
                    <button className="btn btn-primary text-sm py-1 flex items-center">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="border-t border-gray-200">
          <div className="flex overflow-x-auto">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'overview' 
                  ? 'border-primary-600 text-primary-700' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('resume')}
              className={`flex-1 py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'resume' 
                  ? 'border-primary-600 text-primary-700' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Resume
            </button>
            <button 
              onClick={() => setActiveTab('notes')}
              className={`flex-1 py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'notes' 
                  ? 'border-primary-600 text-primary-700' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Notes & Activities
            </button>
          </div>
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'overview' && (
            <>
              {/* About Section */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
                <p className="text-gray-600">
                  Experienced Frontend Developer with 5+ years of experience building responsive and performant web applications. 
                  Strong expertise in React, TypeScript, and modern JavaScript frameworks. Passionate about creating intuitive user 
                  interfaces and optimizing application performance. Experienced in working with cross-functional teams in agile environments.
                </p>
              </div>
              
              {/* Experience Section */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Experience</h2>
                <div className="space-y-6">
                  {mockExperience.map((exp, index) => (
                    <div key={index} className="relative pl-8 pb-6 border-l-2 border-gray-200 last:border-l-0 last:pb-0">
                      <div className="absolute left-0 top-0 -translate-x-1/2 h-5 w-5 rounded-full bg-primary-100 border-2 border-primary-500"></div>
                      <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                      <div className="mt-1 flex items-center text-sm text-gray-600">
                        <Briefcase className="h-4 w-4 mr-1 text-gray-400" />
                        {exp.company}
                        <span className="mx-1.5">•</span>
                        <Clock className="h-4 w-4 mr-1 text-gray-400" />
                        {exp.duration}
                      </div>
                      <p className="mt-2 text-gray-600">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Education Section */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Education</h2>
                <div className="space-y-6">
                  {mockEducation.map((edu, index) => (
                    <div key={index} className="relative pl-8 pb-6 border-l-2 border-gray-200 last:border-l-0 last:pb-0">
                      <div className="absolute left-0 top-0 -translate-x-1/2 h-5 w-5 rounded-full bg-primary-100 border-2 border-primary-500"></div>
                      <h3 className="text-lg font-medium text-gray-900">{edu.degree}</h3>
                      <div className="mt-1 flex items-center text-sm text-gray-600">
                        <GraduationCap className="h-4 w-4 mr-1 text-gray-400" />
                        {edu.institution}
                        <span className="mx-1.5">•</span>
                        <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                        {edu.duration}
                      </div>
                      <p className="mt-2 text-gray-600">{edu.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'resume' && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Resume</h2>
                <button className="btn btn-outline text-sm py-1 flex items-center">
                  <Download className="h-4 w-4 mr-1" />
                  Download PDF
                </button>
              </div>
              
              <div className="h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Document className="h-16 w-16 text-gray-400 mx-auto" />
                  <p className="mt-4 text-gray-500">Resume preview would be displayed here.</p>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'notes' && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Notes & Activities</h2>
                <button className="btn btn-primary text-sm py-1">
                  Add Note
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="relative pl-8 border-l-2 border-gray-200 pb-6">
                  <div className="absolute left-0 top-0 -translate-x-1/2 h-5 w-5 rounded-full bg-blue-100 border-2 border-blue-500"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-medium text-gray-900">Interview Scheduled</h3>
                      <p className="text-sm text-gray-500">Scheduled a technical interview for next Tuesday at 2:00 PM.</p>
                    </div>
                    <span className="text-xs text-gray-500">2 days ago</span>
                  </div>
                </div>
                
                <div className="relative pl-8 border-l-2 border-gray-200 pb-6">
                  <div className="absolute left-0 top-0 -translate-x-1/2 h-5 w-5 rounded-full bg-green-100 border-2 border-green-500"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-medium text-gray-900">Application Reviewed</h3>
                      <p className="text-sm text-gray-500">Initial CV review completed. Strong candidate for the Senior Frontend position.</p>
                    </div>
                    <span className="text-xs text-gray-500">5 days ago</span>
                  </div>
                </div>
                
                <div className="relative pl-8 border-l-2 border-gray-200 pb-0">
                  <div className="absolute left-0 top-0 -translate-x-1/2 h-5 w-5 rounded-full bg-purple-100 border-2 border-purple-500"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-medium text-gray-900">Profile Created</h3>
                      <p className="text-sm text-gray-500">Candidate profile added to the system.</p>
                    </div>
                    <span className="text-xs text-gray-500">1 week ago</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add a Note</h3>
                <textarea
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  placeholder="Add your notes about this candidate..."
                ></textarea>
                <div className="mt-4 flex justify-end">
                  <button className="btn btn-primary text-sm">
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm text-gray-900">candidate@example.com</p>
                  <p className="text-xs text-gray-500">Email</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm text-gray-900">(555) 123-4567</p>
                  <p className="text-xs text-gray-500">Phone</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm text-gray-900">San Francisco, CA</p>
                  <p className="text-xs text-gray-500">Location</p>
                </div>
              </div>
              <div className="pt-3 flex items-center space-x-4">
                <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                  <LinkedIn className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                  <Github className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors">
                  <Globe className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Skills */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
            <div className="space-y-4">
              {mockSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-700">{skill.name}</span>
                    <span className="text-xs text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-primary-600 h-1.5 rounded-full skill-meter-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Match Score */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Match Analysis</h2>
            <div className="flex justify-center">
              <div className="relative h-32 w-32">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="3"
                    strokeDasharray="100, 100"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#1E3A8A"
                    strokeWidth="3"
                    strokeDasharray={`${matchPercentage}, 100`}
                    className="animate-[dash_1.5s_ease-in-out_forwards]"
                    style={{ strokeDashoffset: 0 }}
                  />
                  <text x="18" y="20.5" textAnchor="middle" className="text-lg font-bold fill-primary-800">
                    {matchPercentage}%
                  </text>
                </svg>
              </div>
            </div>
            
            <div className="mt-4 space-y-2">
              <MatchFactor name="Skills" value={92} />
              <MatchFactor name="Experience" value={88} />
              <MatchFactor name="Education" value={85} />
              <MatchFactor name="Location" value={100} />
            </div>
          </div>
          
          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-3">
            <button className="w-full btn btn-primary py-2 flex items-center justify-center">
              <MessageCircle className="h-4 w-4 mr-2" />
              Contact Candidate
            </button>
            <button className="w-full btn btn-outline py-2 flex items-center justify-center">
              <Star className="h-4 w-4 mr-2" />
              Add to Favorites
            </button>
            <button className="w-full btn btn-outline py-2 flex items-center justify-center">
              <Award className="h-4 w-4 mr-2" />
              Schedule Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface MatchFactorProps {
  name: string;
  value: number;
}

const MatchFactor = ({ name, value }: MatchFactorProps) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm text-gray-700">{name}</span>
        <span className="text-xs font-medium text-gray-500">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div 
          className={`h-1.5 rounded-full animate-[expand_1s_ease-out_forwards] ${
            value >= 90 ? 'bg-green-500' : value >= 80 ? 'bg-blue-500' : 'bg-yellow-500'
          }`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

// Document icon component
const Document = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);

export default CandidateDetails;