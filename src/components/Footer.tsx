import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Brain, Rocket, Shield } from 'lucide-react';
import Logo from './common/Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-3">
              <Logo inverted={true} />
            </div>
            <p className="text-gray-300 max-w-md mb-4 leading-relaxed text-sm">
              Revolutionizing job searching with AI-powered matching technology. Connect with your dream career through intelligent job recommendations and personalized insights.
            </p>
            <div className="flex space-x-3">
              <SocialLink icon={<Facebook size={18} />} href="https://facebook.com" />
              <SocialLink icon={<Twitter size={18} />} href="https://twitter.com" />
              <SocialLink icon={<Linkedin size={18} />} href="https://linkedin.com" />
              <SocialLink icon={<Instagram size={18} />} href="https://instagram.com" />
            </div>
          </div>
          
          {/* Job Seekers */}
          <div>
            <h3 className="text-base font-bold text-white mb-3 flex items-center">
              <Rocket className="h-4 w-4 mr-2 text-blue-400" />
              For Job Seekers
            </h3>
            <ul className="space-y-2">
              <FooterLink to="/search" label="Browse Jobs" />
              <FooterLink to="/upload-cv" label="Upload Resume" />
              <FooterLink to="/dashboard" label="My Dashboard" />
              <FooterLink to="/profile" label="My Profile" />
              <FooterLink to="/career-advice" label="Career Advice" />
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h3 className="text-base font-bold text-white mb-3 flex items-center">
              <Brain className="h-4 w-4 mr-2 text-blue-400" />
              Resources
            </h3>
            <ul className="space-y-2">
              <FooterLink to="/help" label="Help Center" />
              <FooterLink to="/resume-tips" label="Resume Tips" />
              <FooterLink to="/interview-prep" label="Interview Prep" />
              <FooterLink to="/salary-guide" label="Salary Guide" />
              <FooterLink to="/blog" label="Career Blog" />
            </ul>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <FeatureHighlight 
              icon={<Brain className="h-5 w-5" />}
              title="AI-Powered Matching"
              description="Advanced algorithms for perfect job-candidate alignment"
            />
            <FeatureHighlight 
              icon={<Rocket className="h-5 w-5" />}
              title="Lightning Fast"
              description="Find your dream job in minutes, not months"
            />
            <FeatureHighlight 
              icon={<Shield className="h-5 w-5" />}
              title="Privacy Protected"
              description="Your data is secure with enterprise-grade encryption"
            />
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="pt-4 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} TalentMatcherPro. All rights reserved. Powered by AI.
          </p>
          <div className="mt-2 md:mt-0">
            <ul className="flex space-x-4">
              <FooterLink to="/terms" label="Terms" />
              <FooterLink to="/privacy" label="Privacy" />
              <FooterLink to="/security" label="Security" />
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

interface SocialLinkProps {
  icon: React.ReactNode;
  href: string;
}

const SocialLink = ({ icon, href }: SocialLinkProps) => {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-700 transition-all duration-300 transform hover:scale-110"
      aria-label="Social media"
    >
      {icon}
    </a>
  );
};

interface FooterLinkProps {
  to: string;
  label: string;
}

const FooterLink = ({ to, label }: FooterLinkProps) => {
  return (
    <li>
      <Link 
        to={to} 
        className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm"
      >
        {label}
      </Link>
    </li>
  );
};

interface FeatureHighlightProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureHighlight = ({ icon, title, description }: FeatureHighlightProps) => {
  return (
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0 p-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-white mb-1 text-sm">{title}</h4>
        <p className="text-gray-300 text-xs">{description}</p>
      </div>
    </div>
  );
};

export default Footer;