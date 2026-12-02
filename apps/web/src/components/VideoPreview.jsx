import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VideoPreview = ({ videoUrl, fallbackUrl, title }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div 
        className="relative w-full h-32 bg-gray-100 rounded-lg overflow-hidden cursor-pointer group border border-gray-200"
        onClick={() => setIsOpen(true)}
      >
        {fallbackUrl ? (
          <img src={fallbackUrl} alt={title} className="w-full h-full object-cover" />
        ) : videoUrl ? (
          <video src={videoUrl} className="w-full h-full object-cover" preload="metadata" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200">
            No Media
          </div>
        )}
        
        {videoUrl && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
            <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <Play className="text-[var(--admin-navy)] ml-1" size={20} />
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && videoUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-[var(--admin-cyan)] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <X size={32} />
            </button>
            <video 
              src={videoUrl} 
              controls 
              autoPlay 
              className="max-w-full max-h-[85vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VideoPreview;