import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Facebook } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center space-y-4">
      {/* Facebook Button */}
      <motion.a
        href="https://www.facebook.com/profile.php?id=61589931214749"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-12 h-12 bg-[hsl(224,80%,20%)] text-white rounded-full shadow-lg hover:shadow-[0_0_15px_rgba(0,201,200,0.8)] transition-all duration-350 group"
        aria-label="Facebook"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <Facebook size={24} className="group-hover:text-[hsl(180,100%,39%)] transition-colors" />
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/263781065482"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl hover:bg-[#1ebe57] transition-colors duration-350 animate-bounce-gentle group"
        aria-label="Chat with us on WhatsApp"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-pulse-ring"></div>
        <MessageCircle size={32} />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-[hsl(226,80%,10%)] text-white text-sm px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-[hsl(180,100%,39%)]/30">
          Chat with us
        </span>
      </motion.a>
    </div>
  );
};

export default FloatingButtons;