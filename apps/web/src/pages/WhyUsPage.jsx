import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Users, Clock, Palette, CheckCircle, MapPin } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';

const WhyUsPage = () => {
  const { getSectionImage } = usePageSections('whyUs');

  const features = [
    { icon: Star, title: 'Unmatched Quality', desc: 'Premium materials on every project. No compromises.' },
    { icon: Users, title: 'Experienced Certified Team', desc: 'Hundreds of projects completed. Trained professionals.' },
    { icon: Clock, title: 'On Time Within Budget', desc: 'Fixed quotes, no surprises. Delivery guaranteed.' },
    { icon: Palette, title: 'Custom Design Options', desc: 'Wide range of styles and patterns to choose from.' },
    { icon: CheckCircle, title: 'Full Service Start to Finish', desc: 'One team handles everything. Zero hassle.' },
    { icon: MapPin, title: 'Proudly Local Harare-Based', desc: 'We know the local environment and community.' },
  ];

  const tableRows = [
    { feature: 'Free site assessment', us: '✅', them: '❌' },
    { feature: 'Fixed upfront pricing', us: '✅', them: '❌' },
    { feature: '3D design options', us: '✅', them: '❌' },
    { feature: 'Certified installation', us: '✅', them: '❌' },
    { feature: 'Aftercare & sealing', us: '✅', them: '❌' },
    { feature: 'Ongoing maintenance', us: '✅', them: '❌' },
    { feature: 'Local Harare team', us: '✅', them: '❌' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Why Choose Us - PrimeScape Paving</title>
        <meta name="description" content="Harare's most trusted paving and landscaping specialists." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="whyUs"
        title="Why Choose PrimeScape?"
        subtitle="Harare's most trusted paving and landscaping specialists"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      {/* Icon Blocks */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-10 rounded-2xl border border-gray-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
              >
                <div className="w-16 h-16 bg-[hsl(180,100%,39%)]/10 rounded-xl flex items-center justify-center mb-6">
                  <feat.icon size={32} className="text-[hsl(180,100%,39%)]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feat.title}</h3>
                <p className="text-gray-600 text-lg">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">PrimeScape vs The Rest</h2>
            <div className="w-24 h-1 bg-[hsl(180,100%,39%)] mx-auto"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-lg"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200">
                  <th className="p-6 font-bold text-gray-900 text-xl">Feature</th>
                  <th className="p-6 font-bold text-[hsl(180,100%,39%)] text-xl text-center">PrimeScape</th>
                  <th className="p-6 font-bold text-gray-500 text-xl text-center">Others</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, idx) => (
                  <tr key={idx} className={`border-b border-gray-100 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100 transition-colors`}>
                    <td className="p-6 font-medium text-gray-700 text-lg">{row.feature}</td>
                    <td className="p-6 text-center text-2xl">{row.us}</td>
                    <td className="p-6 text-center text-2xl opacity-50">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-gray-50 bg-cover bg-center bg-fixed" style={{ backgroundImage: getSectionImage('cta_bg', '') ? `url(${getSectionImage('cta_bg', '')})` : 'none' }}>
        <div className="absolute inset-0 bg-white/90"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-10"
          >
            Join satisfied clients across Harare.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <Link to="/hire-us" className="px-10 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 text-lg hover:-translate-y-1">
              Hire Us Now
            </Link>
            <Link to="/portfolio" className="px-10 py-4 bg-transparent border-2 border-gray-900 text-gray-900 font-bold rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 text-lg hover:-translate-y-1">
              See Our Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default WhyUsPage;