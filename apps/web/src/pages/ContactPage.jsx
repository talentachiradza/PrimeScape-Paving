import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Facebook, MessageCircle, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';

const ContactPage = () => {
  const { getSectionImage } = usePageSections('contact');
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msgs = JSON.parse(localStorage.getItem('quickMessages') || '[]');
    msgs.push({ ...formData, date: new Date().toISOString() });
    localStorage.setItem('quickMessages', JSON.stringify(msgs));
    setIsSent(true);
    setFormData({ name: '', phone: '', service: '', message: '' });
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Contact Us - PrimeScape Paving</title>
        <meta name="description" content="Get in touch with PrimeScape Paving & Landscaping." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="contact"
        title="Get In Touch"
        subtitle="We're here to help with your paving and landscaping needs"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* LEFT COLUMN - Info Cards */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)] flex items-start space-x-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-[hsl(180,100%,39%)]/10 p-3 rounded-full"><Phone className="text-[hsl(180,100%,39%)]" size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Phone</h4>
                  <p className="text-gray-600">Anotidaishe: <a href="tel:+263781065482" className="hover:text-[hsl(180,100%,39%)] font-medium">+263 77 875 3128</a></p>
                  <p className="text-gray-600">Talent: <a href="tel:+263712272508" className="hover:text-[hsl(180,100%,39%)] font-medium">+263 712 272508</a></p>
                </div>
              </div>

              <a href="https://wa.me/263781065482" target="_blank" rel="noopener noreferrer" className="block bg-white p-6 rounded-xl shadow-md border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)] flex items-start space-x-4 hover:-translate-y-1 transition-transform duration-300 group">
                <div className="bg-[#25D366]/10 p-3 rounded-full group-hover:bg-[#25D366] transition-colors"><MessageCircle className="text-[#25D366] group-hover:text-white transition-colors" size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">WhatsApp</h4>
                  <p className="text-gray-600 group-hover:text-gray-900 transition-colors">Chat with us on WhatsApp</p>
                </div>
              </a>

              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)] flex items-start space-x-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-[hsl(180,100%,39%)]/10 p-3 rounded-full"><MapPin className="text-[hsl(180,100%,39%)]" size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Location</h4>
                  <p className="text-gray-600">Harare, Zimbabwe</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)] flex items-start space-x-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-[hsl(180,100%,39%)]/10 p-3 rounded-full"><Clock className="text-[hsl(180,100%,39%)]" size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Hours</h4>
                  <p className="text-gray-600">Monday–Saturday 7:00am–5:00pm</p>
                </div>
              </div>

              <a href="https://www.facebook.com/profile.php?id=61589931214749" target="_blank" rel="noopener noreferrer" className="block bg-white p-6 rounded-xl shadow-md border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)] flex items-start space-x-4 hover:-translate-y-1 transition-transform duration-300 group">
                <div className="bg-[#1877F2]/10 p-3 rounded-full group-hover:bg-[#1877F2] transition-colors"><Facebook className="text-[#1877F2] group-hover:text-white transition-colors" size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Facebook</h4>
                  <p className="text-gray-600 group-hover:text-gray-900 transition-colors">Follow us on Facebook</p>
                </div>
              </a>

            </motion.div>

            {/* RIGHT COLUMN - Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-white p-8 md:p-10 rounded-xl shadow-xl border border-gray-100 border-t-4 border-t-[hsl(180,100%,39%)]">
                <h3 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h3>
                
                {isSent ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 text-green-800 p-8 rounded-lg border border-green-200 text-center">
                    <CheckCircle2 size={48} className="mx-auto mb-4 text-green-500" />
                    <p className="text-xl font-bold">Thank you!</p>
                    <p>We'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Name *</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone *</label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Service *</label>
                      <select name="service" required value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all">
                        <option value="">Select a service</option>
                        <option value="Driveway Paving">Driveway Paving</option>
                        <option value="Brick & Concrete Paving">Brick & Concrete Paving</option>
                        <option value="3D Paving Designs">3D Paving Designs</option>
                        <option value="Garden & Landscape Design">Garden & Landscape Design</option>
                        <option value="Paving Repairs & Renovations">Paving Repairs & Renovations</option>
                        <option value="Yard Cleaning & Maintenance">Yard Cleaning & Maintenance</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Message *</label>
                      <textarea name="message" required rows="5" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all resize-none"></textarea>
                    </div>

                    <button type="submit" className="w-full py-4 bg-[hsl(180,100%,39%)] text-white font-bold text-lg rounded-lg hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                      Send Message
                    </button>
                  </form>
                )}

                <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                  <p className="text-gray-500 text-sm">
                    For full project submissions use our <Link to="/hire-us" className="text-[hsl(180,100%,39%)] font-bold hover:underline">Hire Us page</Link>
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default ContactPage;