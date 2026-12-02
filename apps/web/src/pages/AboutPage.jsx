import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Clock, Users, MapPin } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { usePageSections } from '@/hooks/usePageSections.js';

const AboutPage = () => {
  const [sectionVideo, setSectionVideo] = useState("");
  const { getSectionImage } = usePageSections('about');

  useEffect(() => {
    pb.collection('videos').getFirstListItem('heroPage="about"', { $autoCancel: false })
      .then(record => {
        if(record.videoFile) setSectionVideo(pb.files.getUrl(record, record.videoFile));
      })
      .catch(err => console.log("No about video found"));
  }, []);

  const values = [
    { icon: Award, title: 'Quality First' },
    { icon: Clock, title: 'On Time Always' },
    { icon: Users, title: 'Certified Team' },
    { icon: MapPin, title: 'Locally Rooted' },
  ];

  const storyImage = getSectionImage('story', '');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>About Us - PrimeScape Paving</title>
        <meta name="description" content="Harare's Leading Paving & Landscaping Specialist." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="about"
        title="About PrimeScape"
        subtitle="Harare's Leading Paving & Landscaping Specialist"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      {/* Two-Column Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              {storyImage ? (
                <img 
                  src={storyImage} 
                  alt="Construction team working" 
                  className="rounded-xl shadow-2xl w-full object-cover h-[500px]" 
                  loading="lazy"
                />
              ) : (
                <div className="rounded-xl shadow-2xl w-full h-[500px] bg-gray-100"></div>
              )}
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 space-y-8"
            >
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-gray-900">Our Story</h2>
                <div className="w-16 h-1 bg-[hsl(180,100%,39%)]"></div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  PrimeScape Paving is Harare's leading paving and landscaping specialist. We transform driveways, patios, gardens, and commercial spaces into beautiful, durable outdoor environments.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our certified professionals use only the finest materials, delivering every project on time and within budget.
                </p>
              </div>
              
              <blockquote className="border-l-4 border-[hsl(180,100%,39%)] pl-6 py-2">
                <p className="text-2xl font-medium text-[hsl(180,100%,39%)] italic">
                  "Crafting Spaces That Inspire — One Paver at a Time"
                </p>
              </blockquote>

              <div className="pt-4">
                <Link to="/hire-us" className="inline-block px-8 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 text-lg hover:-translate-y-1">
                  Hire Us For Your Project
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Cards */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)] text-center group hover:shadow-xl transition-all duration-300 shadow-md"
              >
                <div className="w-16 h-16 mx-auto bg-[hsl(180,100%,39%)]/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <val.icon size={32} className="text-[hsl(180,100%,39%)]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{val.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white"
          >
            {sectionVideo ? (
              <video 
                controls 
                className="w-full h-[500px] object-cover bg-black"
              >
                <source src={sectionVideo} type="video/mp4" />
                <source src={sectionVideo} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="w-full h-[500px] bg-gray-100 flex items-center justify-center text-gray-500">
                <p className="text-xl font-medium">No video available</p>
              </div>
            )}
            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <p className="text-xl text-gray-900 font-medium">Watch our team transform outdoor spaces</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="relative py-24 bg-gray-50 bg-cover bg-center bg-fixed" style={{ backgroundImage: getSectionImage('cta_bg', '') ? `url(${getSectionImage('cta_bg', '')})` : 'none' }}>
        <div className="absolute inset-0 bg-white/90"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Ready to Transform Your Space?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 mb-10"
          >
            Submit a job request and get a free quote within 24 hours
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/hire-us" className="inline-block px-10 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 text-lg hover:-translate-y-1">
              Submit a Job Request
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default AboutPage;