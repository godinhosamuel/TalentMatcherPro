import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Award, Users, ChevronRight, Check, Briefcase, MapPin, Clock, Building2, TrendingUp, Target, Zap, Sparkles, ArrowRight, Play, Brain, Rocket, Shield, Globe } from 'lucide-react';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-full blur-3xl floating"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-blue-700/20 rounded-full blur-3xl floating-delayed"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-full blur-2xl"></div>
        </div>
        
        <div id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 mb-6 fade-in shadow-lg">
                <Brain className="h-4 w-4 text-blue-600 mr-2" />
                <span className="text-sm font-bold text-blue-700">AI-Powered Job Matching</span>
                <Sparkles className="h-4 w-4 text-blue-600 ml-2" />
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-6 fade-in-delay-1">
                Find Your <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent">Dream</span> Job
              </h1>
              
              <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 fade-in-delay-2 leading-relaxed">
                Revolutionary AI technology that matches your skills with perfect opportunities. Experience the future of job searching with intelligent career recommendations.
              </p>
              
              {/* Enhanced Job Search Form */}
              <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-200/50 mb-8 fade-in-delay-3">
                <div className="flex flex-col md:flex-row gap-3">
                  {/* <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Job title, skills, or company"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 bg-white text-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-medium"
                    />
                  </div> */}
                  {/* <div className="flex-1 relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Location or remote"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 bg-white text-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-medium"
                    />
                  </div> */}
                  <Link 
                    to="/login" 
                    className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                  >
                    <Rocket className="mr-2 w-5 h-5" />
                    Find Jobs
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                
                {/* Popular Searches */}
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-sm font-semibold text-gray-600">Trending:</span>
                  {['AI Engineer', 'Product Manager', 'Full Stack', 'Data Scientist', 'UX Designer', 'DevOps'].map((term) => (
                    <button
                      key={term}
                      className="text-sm px-3 py-1 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-blue-100 hover:to-blue-200 hover:text-blue-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start fade-in-delay-3">
                {/* <Link 
                  to="/upload-cv" 
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                >
                  <Upload className="mr-2 w-5 h-5" />
                  Upload Resume
                </Link> */}
                <Link 
                  to="/demo" 
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center group"
                >
                  <Play className="mr-2 w-4 h-4" />
                  Watch Demo
                </Link>
              </div>
            </div>
            
            {/* Enhanced Hero Visual */}
            <div className="hidden lg:block relative">
              <div className="relative">
                {/* Main Dashboard Card */}
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-200/50 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">AI Job Matches</h3>
                      <p className="text-sm text-gray-500">Personalized for you</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full pulse-glow">
                      98% Match
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { title: 'Senior AI Engineer', company: 'TechCorp', match: 98, salary: '$180k-220k', skills: ['Python', 'TensorFlow', 'AWS'] },
                      { title: 'Product Manager', company: 'InnovateLabs', match: 95, salary: '$150k-190k', skills: ['Strategy', 'Analytics', 'Leadership'] },
                      { title: 'Full Stack Developer', company: 'StartupHub', match: 92, salary: '$120k-160k', skills: ['React', 'Node.js', 'Docker'] }
                    ].map((job, i) => (
                      <div key={i} className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group border border-gray-100">
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <Brain className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900">{job.title}</h4>
                            <p className="text-sm text-gray-600 font-medium">{job.company}</p>
                            <p className="text-sm font-bold text-blue-600">{job.salary}</p>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {job.skills.map((skill) => (
                                <span key={skill} className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-medium">
                                  {skill}
                                </span>
                              ))}
                            </div>
                            <div className="mt-3 flex items-center">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full transition-all duration-1000 shadow-sm"
                                  style={{ width: `${job.match}%` }}
                                ></div>
                              </div>
                              <span className="ml-2 text-sm font-bold text-gray-700">{job.match}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 h-16 w-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-2xl floating">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 h-12 w-12 bg-gradient-to-r from-pink-400 to-red-500 rounded-xl flex items-center justify-center shadow-2xl floating-delayed">
                  <Zap className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id = "features" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
              Why <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">TalentMatcherPro</span> Works
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Experience next-generation job searching with our revolutionary AI platform that understands your career goals and matches you with perfect opportunities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Brain className="h-8 w-8" />}
              title="Smart Job Matching"
              description="Advanced AI analyzes your skills, experience, and preferences to find jobs that perfectly align with your career goals."
              gradient="from-blue-500 to-blue-700"
            />
            <FeatureCard 
              icon={<Rocket className="h-8 w-8" />}
              title="Instant Results"
              description="Get matched with relevant opportunities in seconds. Our real-time engine processes thousands of jobs to find your perfect fit."
              gradient="from-blue-600 to-blue-800"
            />
            <FeatureCard 
              icon={<Shield className="h-8 w-8" />}
              title="Privacy Protected"
              description="Your personal information is completely secure. Control your visibility and decide who can see your profile."
              gradient="from-blue-400 to-blue-600"
            />
            <FeatureCard 
              icon={<TrendingUp className="h-8 w-8" />}
              title="Career Insights"
              description="Get personalized career advice and salary insights to make informed decisions about your next career move."
              gradient="from-blue-500 to-blue-700"
            />
            <FeatureCard 
              icon={<Globe className="h-8 w-8" />}
              title="Global Opportunities"
              description="Access job opportunities from companies worldwide, including remote positions and international roles."
              gradient="from-blue-600 to-blue-800"
            />
            <FeatureCard 
              icon={<Target className="h-8 w-8" />}
              title="Perfect Matches"
              description="Our algorithm considers 200+ factors including culture fit, growth potential, and career progression opportunities."
              gradient="from-blue-400 to-blue-600"
            />
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white mb-3">Trusted by Job Seekers Worldwide</h2>
            <p className="text-lg text-white/90">Join millions of professionals who found their dream careers</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <StatCard number="2M+" label="Job Seekers" />
            <StatCard number="500K+" label="Jobs Posted" />
            <StatCard number="1M+" label="Successful Hires" />
            <StatCard number="98%" label="Match Accuracy" />
          </div>
        </div>
      </section>
      
      {/* Featured Opportunities Section */}
      {/* <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-3">
                Featured Opportunities
              </h2>
              <p className="text-lg text-gray-600">
                Hand-picked positions from top companies
              </p>
            </div>
            <Link 
              to="/search" 
              className="px-5 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center group"
            >
              View All Jobs
              <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Senior AI Engineer',
                company: 'TechCorp Inc.',
                location: 'San Francisco, CA',
                type: 'Full-time',
                salary: '$180k - $220k',
                skills: ['Python', 'TensorFlow', 'AWS'],
                posted: '2 hours ago',
                urgent: true,
                logo: 'from-blue-500 to-blue-700'
              },
              {
                title: 'Product Manager',
                company: 'Innovation Labs',
                location: 'Remote',
                type: 'Full-time',
                salary: '$150k - $190k',
                skills: ['Strategy', 'Analytics', 'Leadership'],
                posted: '1 day ago',
                urgent: false,
                logo: 'from-blue-600 to-blue-800'
              },
              {
                title: 'UX Design Lead',
                company: 'Design Studio',
                location: 'New York, NY',
                type: 'Full-time',
                salary: '$130k - $170k',
                skills: ['Figma', 'User Research', 'Design Systems'],
                posted: '3 hours ago',
                urgent: false,
                logo: 'from-blue-400 to-blue-600'
              }
            ].map((job, index) => (
              <JobCard key={index} job={job} />
            ))}
          </div>
        </div>
      </section> */}
      
      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-gray-600">
              Real stories from professionals who found their dream jobs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard 
              quote="TalentMatcherPro found me my dream role in just 48 hours. The AI matching was incredibly precise and saved me months of job searching."
              author="Sarah Chen"
              role="Senior AI Engineer"
              company="Google"
              avatar="from-blue-500 to-blue-700"
            />
            <TestimonialCard 
              quote="I was skeptical about AI job matching, but this platform understood my career goals better than I did. Got 3 offers in my first week!"
              author="Michael Rodriguez"
              role="Product Manager"
              company="Microsoft"
              avatar="from-blue-600 to-blue-800"
            />
            <TestimonialCard 
              quote="As a career changer, the platform's insights helped me transition into tech successfully. The personalized recommendations were spot-on."
              author="Emily Johnson"
              role="UX Designer"
              company="Airbnb"
              avatar="from-blue-400 to-blue-600"
            />
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            Ready to Find Your Dream Job?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join millions of job seekers who discovered their perfect opportunities through our revolutionary AI-powered platform. Your dream career is just one click away.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Link 
              to="/upload-cv" 
              className="px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 font-black rounded-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Upload Your Resume
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link> */}
            <Link 
              to="/login" 
              className="px-8 py-3 bg-transparent border-2 border-white text-white hover:bg-white/10 font-black rounded-xl transition-all duration-300"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-6">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">
              Get started in three simple steps and discover your perfect career opportunity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard 
              step="1"
              title="Upload Your Resume"
              description="Upload your resume and let our advanced AI analyze your skills, experience, and career preferences with unprecedented precision."
              icon={<Upload className="h-10 w-10" />}
              gradient="from-blue-500 to-blue-700"
            />
            <StepCard 
              step="2"
              title="Get AI Matches"
              description="Our intelligent algorithm processes thousands of opportunities and finds perfect matches based on 200+ compatibility factors."
              icon={<Brain className="h-10 w-10" />}
              gradient="from-blue-600 to-blue-800"
            />
            <StepCard 
              step="3"
              title="Land Your Dream Job"
              description="Apply to matched positions with confidence and accelerate your career with our streamlined application process."
              icon={<Rocket className="h-10 w-10" />}
              gradient="from-blue-400 to-blue-600"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

const FeatureCard = ({ icon, title, description, gradient }: FeatureCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group border border-gray-100 hover:scale-105">
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

interface StatCardProps {
  number: string;
  label: string;
}

const StatCard = ({ number, label }: StatCardProps) => {
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-black text-white mb-2">{number}</div>
      <div className="text-white/90 text-lg font-semibold">{label}</div>
    </div>
  );
};

interface JobCardProps {
  job: {
    title: string;
    company: string;
    location: string;
    type: string;
    salary: string;
    skills: string[];
    posted: string;
    urgent: boolean;
    logo: string;
  };
}

const JobCard = ({ job }: JobCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group border border-gray-100 hover:scale-105">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-start gap-3">
          <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${job.logo} flex items-center justify-center text-white font-black text-lg shadow-lg`}>
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 flex items-center">
              {job.title}
              {job.urgent && (
                <span className="ml-2 text-xs font-bold text-red-700 bg-red-100 py-1 px-2 rounded-full">
                  URGENT
                </span>
              )}
            </h3>
            <div className="mt-1 flex items-center text-sm text-gray-600 font-medium">
              <Building2 className="h-4 w-4 mr-1" />
              {job.company}
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-600 font-medium">
          <MapPin className="h-4 w-4 mr-2 text-gray-400" />
          {job.location}
        </div>
        <div className="flex items-center text-sm text-gray-600 font-medium">
          <Briefcase className="h-4 w-4 mr-2 text-gray-400" />
          {job.type} • {job.salary}
        </div>
        <div className="flex items-center text-sm text-gray-600 font-medium">
          <Clock className="h-4 w-4 mr-2 text-gray-400" />
          {job.posted}
        </div>
      </div>
      
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <span 
              key={skill} 
              className="text-sm px-3 py-1 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 font-semibold"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <button className="text-sm text-blue-600 hover:text-blue-800 font-bold">
          Save Job
        </button>
        <Link 
          to="/search"
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
};

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

const TestimonialCard = ({ quote, author, role, company, avatar }: TestimonialCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:scale-105">
      <div className="mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="inline-block h-5 w-5 text-yellow-400 fill-current" />
        ))}
      </div>
      <p className="text-gray-600 italic mb-6 leading-relaxed font-medium">"{quote}"</p>
      <div className="flex items-center">
        <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${avatar} flex items-center justify-center mr-3 text-white font-black text-lg shadow-lg`}>
          {author.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-gray-900">{author}</div>
          <div className="text-sm text-gray-500 font-medium">{role} at {company}</div>
        </div>
      </div>
    </div>
  );
};

interface StepCardProps {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
}

const StepCard = ({ step, title, description, icon, gradient }: StepCardProps) => {
  return (
    <div className="text-center group">
      <div className="relative mb-8">
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mx-auto text-white group-hover:scale-110 transition-transform duration-300 shadow-2xl`}>
          {icon}
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-gray-200 text-gray-900 flex items-center justify-center text-sm font-black shadow-lg">
          {step}
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

// Upload icon component
const Upload = ({ className }: { className?: string }) => (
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
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default HomePage;