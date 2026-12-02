import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, MessageCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsWorkOpen(false);
  }, [location]);

  const serviceLinks = [
    { name: 'Driveway Paving', path: '/services#driveway' },
    { name: 'Brick & Concrete', path: '/services#brick' },
    { name: '3D Paving Designs', path: '/services#3d' },
    { name: 'Garden & Landscape', path: '/services#garden' },
    { name: 'Paving Repairs', path: '/services#repairs' },
    { name: 'Yard Maintenance', path: '/services#yard' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav shadow-sm' : 'bg-white'
      }`}
    >
      <nav className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center z-50 flex-shrink-0">
            <img
              src="https://lfwkanpdiprphzfhdowo.supabase.co/storage/v1/object/public/PrimeScape%20paving/PrimeScape%20Logo%20(1).jpg"
              alt="PrimeScape Logo"
              className="h-[50px] md:h-[60px] w-auto object-contain bg-transparent"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-6 whitespace-nowrap text-sm font-medium">
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/expertise" className="nav-link">Our Expertise</Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link to="/services" className="nav-link flex items-center gap-1">
                Services <ChevronDown size={14} className={`transform transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </Link>
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                  >
                    {serviceLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-4 py-3 text-gray-900 hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Work/Projects Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsWorkOpen(true)}
              onMouseLeave={() => setIsWorkOpen(false)}
            >
              <span className="nav-link flex items-center gap-1 cursor-pointer">
                Work <ChevronDown size={14} className={`transform transition-transform duration-200 ${isWorkOpen ? 'rotate-180' : ''}`} />
              </span>
              <AnimatePresence>
                {isWorkOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                  >
                    <Link to="/portfolio" className="block px-4 py-3 text-gray-900 hover:bg-cyan-50 hover:text-cyan-600 transition-colors">Portfolio</Link>
                    <Link to="/gallery" className="block px-4 py-3 text-gray-900 hover:bg-cyan-50 hover:text-cyan-600 transition-colors">Gallery</Link>
                    <Link to="/recent-projects" className="block px-4 py-3 text-gray-900 hover:bg-cyan-50 hover:text-cyan-600 transition-colors">Recent Projects</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/products" className="nav-link">Products</Link>
            <Link to="/booking" className="nav-link">Booking</Link>
            <Link to="/hire-us" className="nav-link text-primary font-bold">Hire Us</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>

          {/* Social & Mobile Toggle */}
          <div className="flex items-center space-x-4 z-50">
            <div className="hidden md:flex items-center space-x-3">
              <a href="https://www.facebook.com/profile.php?id=61589931214749" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-cyan-600 transition-colors p-1">
                <Facebook size={20} />
              </a>
              <a href="https://wa.me/263781065482" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-cyan-600 transition-colors p-1">
                <MessageCircle size={20} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden text-gray-900 p-2 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="fixed inset-0 top-0 right-0 w-full h-screen bg-white z-40 pt-24 px-6 overflow-y-auto pb-10"
            >
              <div className="flex flex-col space-y-5">
                <Link to="/about" className="text-xl font-bold text-gray-900 hover:text-cyan-600">About</Link>
                <Link to="/expertise" className="text-xl font-bold text-gray-900 hover:text-cyan-600">Our Expertise</Link>
                
                <div className="space-y-3">
                  <Link to="/services" className="text-xl font-bold text-cyan-600">Services</Link>
                  <div className="pl-4 flex flex-col space-y-3 border-l-2 border-cyan-600/30">
                    {serviceLinks.map((link) => (
                      <Link key={link.path} to={link.path} className="text-gray-700 hover:text-gray-900">{link.name}</Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-xl font-bold text-cyan-600">Our Work</span>
                  <div className="pl-4 flex flex-col space-y-3 border-l-2 border-cyan-600/30">
                    <Link to="/portfolio" className="text-gray-700 hover:text-gray-900">Portfolio</Link>
                    <Link to="/gallery" className="text-gray-700 hover:text-gray-900">Gallery</Link>
                    <Link to="/recent-projects" className="text-gray-700 hover:text-gray-900">Recent Projects</Link>
                  </div>
                </div>

                <Link to="/products" className="text-xl font-bold text-gray-900 hover:text-cyan-600">Products</Link>
                <Link to="/booking" className="text-xl font-bold text-gray-900 hover:text-cyan-600">Booking</Link>
                <Link to="/hire-us" className="text-xl font-bold text-gray-900 hover:text-cyan-600">Hire Us</Link>
                <Link to="/contact" className="text-xl font-bold text-gray-900 hover:text-cyan-600">Contact</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <style dangerouslySetInnerHTML={{__html: `
        .nav-link {
          position: relative;
          color: #111827;
          padding-bottom: 4px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: #06b6d4;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: #06b6d4;
        }
      `}} />
    </motion.header>
  );
};

export default Header;