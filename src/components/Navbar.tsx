import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Menu} from 'lucide-react'; // Menu and Sparkles already included
import Logo from './common/Logo';
import { getCurrentUser } from '../config/cognitoConfig';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();

  // Treat /confirm like /login and /register for navbar hiding
  const isAuthPage = ['/login', '/register', '/confirm'].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkLogin = () => {
      const user = getCurrentUser();
      if (user) {
        user.getSession((err: any, session: any) => {
          if (err || !session.isValid()) {
            setIsAuthenticated(false);
          } else {
            setIsAuthenticated(true);
          }
        });
      } else {
        setIsAuthenticated(false);
      }
    };

    checkLogin();
  }, []);

  // Logout function
  const handleLogout = () => {
    const user = getCurrentUser();
    if (user) {
      user.signOut();
      setIsAuthenticated(false);
      navigate('/');
    }
  };

  // Smooth scroll handler for landing page links
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbarHeight = document.querySelector('header')?.offsetHeight || 0;
      const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-xl border-b border-gray-200/50' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center h-20">

          {/* Logo navigates to Dashboard if logged in */}
          <div onClick={() => navigate(isAuthenticated ? '/dashboard' : '/')} className="cursor-pointer flex items-center group hover:scale-105 transition-transform duration-200">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          {!isAuthPage && (
            <div className="hidden lg:flex items-center space-x-4">
              {!isAuthenticated ? (
                <>
                  <a href="#hero" onClick={(e) => handleSmoothScroll(e, 'hero')} className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Home</a>
                  <a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Features</a>
                  <a href="#how-it-works" onClick={(e) => handleSmoothScroll(e, 'how-it-works')} className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">How it Works</a>
                </>
              ) : (
                <>
                  <Link to="/dashboard" className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Dashboard</Link>
                  <Link to="/search" className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Find Jobs</Link>
                  <Link to="/upload-cv" className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Upload CV</Link>
                  <Link to="/profile" className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Update Profile</Link>
                </>
              )}
            </div>
          )}

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl">Login</Link>
                <Link to="/register" className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 rounded-xl shadow-lg flex items-center">
                  <Sparkles className="h-4 w-4 mr-1" /> Sign Up
                </Link>
              </>
            ) : (
              <button onClick={handleLogout} className="px-4 py-2 text-sm font-bold text-red-600 hover:text-red-800 hover:bg-red-50 rounded-xl">Logout</button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100">
            <Menu className="h-5 w-5" />
          </button>
        </nav>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/50">
              {!isAuthPage ? (
                !isAuthenticated ? (
                  <>
                    <a href="#hero" onClick={(e) => handleSmoothScroll(e, 'hero')} className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">Home</a>
                    <a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">Features</a>
                    <a href="#how-it-works" onClick={(e) => handleSmoothScroll(e, 'how-it-works')} className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">How it Works</a>
                    <Link to="/login" className="block px-3 py-2 text-base font-bold text-blue-600 hover:text-blue-800">Login</Link>
                    <Link to="/register" className="block px-3 py-2 text-base font-bold text-white bg-gradient-to-r from-blue-500 to-blue-700 text-center rounded-lg">Sign Up</Link>
                  </>
                ) : (
                  <>
                    <Link to="/dashboard" className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">Dashboard</Link>
                    <Link to="/search" className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">Find Jobs</Link>
                    <Link to="/upload-cv" className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">Upload CV</Link>
                    <Link to="/profile" className="block px-3 py-2 text-base font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">Update Profile</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-base font-bold text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg">Logout</button>
                  </>
                )
              ) : (
                <>
                  {/* On auth pages (including confirm), show only auth buttons */}
                  <Link to="/login" className="block px-3 py-2 text-base font-bold text-blue-600 hover:text-blue-800">Login</Link>
                  <Link to="/register" className="block px-3 py-2 text-base font-bold text-white bg-gradient-to-r from-blue-500 to-blue-700 text-center rounded-lg">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;