import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Hire Us', path: '/hire-us' },
    { name: 'Products', path: '/products' },
    { name: 'Why Us', path: '/why-us' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-white text-gray-900 pt-16 pb-6 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <img
              src="https://lfwkanpdiprphzfhdowo.supabase.co/storage/v1/object/public/PrimeScape%20paving/PrimeScape%20Logo%20(1).jpg"
              alt="PrimeScape Logo"
              className="h-[70px] w-auto object-contain bg-transparent"
            />
            <p className="text-cyan-600 text-lg italic font-medium">
              Crafting Spaces That Inspire — One Paver at a Time
            </p>
            <p className="text-gray-700 font-semibold">
              Building Excellence In Zimbabwe
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold border-b-2 border-cyan-600 pb-2 inline-block text-gray-900">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-700 hover:text-cyan-600 transition-colors duration-300 flex items-center space-x-2"
                  >
                    <span className="text-cyan-600 text-xs">▶</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Socials */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold border-b-2 border-cyan-600 pb-2 inline-block text-gray-900">
              Contact & Social
            </h4>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start space-x-3">
                <Phone size={20} className="text-cyan-600 mt-1 flex-shrink-0" />
                <div>
                  <p>Anotidaishe: <a href="tel:+263778753128" className="hover:text-cyan-600 transition-colors font-medium">+263 77 875 3128</a></p>
                  <p>Talent: <a href="tel:+263781065482" className="hover:text-cyan-600 transition-colors font-medium">+263 78 106 5482</a></p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-cyan-600 mt-1 flex-shrink-0" />
                <p>Harare, Zimbabwe</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock size={20} className="text-cyan-600 mt-1 flex-shrink-0" />
                <p>Monday–Saturday<br/>7:00am – 5:00pm</p>
              </div>
            </div>

            <div className="pt-4 flex space-x-4">
              <a
                href="https://wa.me/263781065482"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} className="text-white" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61589931214749"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md"
                aria-label="Facebook"
              >
                <Facebook size={20} className="text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 text-center text-sm text-gray-600">
          <p>&copy; 2026 PrimeScape Paving & Landscaping | Harare, Zimbabwe | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;