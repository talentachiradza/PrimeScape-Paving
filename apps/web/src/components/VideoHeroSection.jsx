import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient.js';

const VideoHeroSection = ({ 
  pageName, 
  title, 
  subtitle, 
  heroImageUrl, 
  heightClass = "h-[60vh] min-h-[500px]",
  children 
}) => {
  const [videoUrl, setVideoUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      setIsLoading(true);
      try {
        const vData = await pb.collection('videos').getFirstListItem(`heroPage="${pageName}"`, {
          $autoCancel: false
        });
        if (vData && vData.videoFile) {
          setVideoUrl(pb.files.getUrl(vData, vData.videoFile));
        }
      } catch (err) {
        // No video found, fallback to image
      } finally {
        setIsLoading(false);
      }
    };

    if (pageName) {
      fetchVideo();
    } else {
      setIsLoading(false);
    }
  }, [pageName]);

  return (
    <section className={`relative flex items-center justify-center overflow-hidden ${heightClass} bg-[hsl(226,80%,10%)]`}>
      {/* Background Media */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none bg-cover bg-center transition-opacity duration-700" 
        style={{ 
          backgroundImage: heroImageUrl ? `url(${heroImageUrl})` : 'none', 
          backgroundColor: 'hsl(226,80%,10%)',
          opacity: isLoading ? 0 : 1 
        }}
      >
        {videoUrl && !isLoading && (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={videoUrl} type="video/mp4" />
            <source src={videoUrl} type="video/webm" />
          </video>
        )}
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-[rgba(5,14,45,0.7)] mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[hsl(226,80%,10%)]/90"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center mt-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 text-shadow leading-tight max-w-5xl tracking-tight"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 text-shadow-sm max-w-3xl font-medium leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {children}
      </div>
    </section>
  );
};

export default VideoHeroSection;