import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';

const FAQPage = () => {
  const { getSectionImage } = usePageSections('faq');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: "How do I get a quote?", a: "You can get a free quote by filling out the form on our 'Hire Us' page, calling us directly, or sending a message via WhatsApp. We'll arrange a site visit to assess your needs and provide a detailed estimate." },
    { q: "Do you supply only or also install?", a: "We offer full supply and installation services. We source premium materials and our certified team handles the entire installation process from start to finish." },
    { q: "Which areas do you service?", a: "We primarily service Harare and the surrounding areas. If you are located outside Harare, please contact us to discuss if we can accommodate your project." },
    { q: "How long does a driveway take?", a: "A standard residential driveway typically takes 3 to 5 days to complete, depending on the size, weather conditions, and the amount of site preparation required." },
    { q: "Do you offer 3D paving designs?", a: "Yes! We specialize in intricate 3D paving patterns including Arrow, Diamond, Scallop, Tri-Hex, and Cobble series to give your space a unique, premium look." },
    { q: "Can you repair instead of full replacement?", a: "Absolutely. We offer comprehensive repair services including re-levelling sunken areas, replacing broken pavers, and fixing edge restraints to extend the life of your existing paving." },
    { q: "Do you offer ongoing maintenance?", a: "Yes, we provide yard cleaning and maintenance packages. This includes pressure washing, weed removal, and seasonal clean-ups to keep your outdoor spaces pristine." },
    { q: "What payment methods do you accept?", a: "We accept cash, bank transfers, and mobile money payments. Payment terms are typically discussed and agreed upon during the quoting process." },
    { q: "Is there a minimum project size?", a: "We handle projects of all sizes, from small patio repairs to large commercial parking lots. Contact us with your requirements and we'll be happy to help." },
    { q: "How do I know quality will be good?", a: "We use only premium materials and our team is highly experienced. We stand behind our craftsmanship and offer a standard 1-year warranty on all new installations." }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>FAQ - PrimeScape Paving</title>
        <meta name="description" content="Find answers to common questions about our paving and landscaping services." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="faq"
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our services"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      {/* FAQ Accordion */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <button 
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                >
                  <span className="font-bold text-lg text-gray-900 pr-4">{faq.q}</span>
                  <div className={`p-2 rounded-full bg-gray-100 text-gray-500 transform transition-all duration-300 ${openIndex === idx ? 'rotate-180 bg-[hsl(180,100%,39%)] text-white' : ''}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-gray-600 border-t border-gray-100 pt-4 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-gray-50 text-center border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-8"
          >
            Still have questions?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <Link to="/contact" className="px-10 py-4 bg-transparent border-2 border-[hsl(180,100%,39%)] text-[hsl(180,100%,39%)] font-bold rounded-full hover:bg-[hsl(180,100%,39%)] hover:text-white transition-all duration-300 text-lg hover:-translate-y-1">
              Contact Us
            </Link>
            <Link to="/hire-us" className="px-10 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 text-lg hover:-translate-y-1">
              Hire Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default FAQPage;