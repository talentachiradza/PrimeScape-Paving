import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Upload, Calendar, DollarSign, MapPin, Phone, MessageCircle, Facebook, Shield, PenTool, Zap, Map } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';

const HireUsPage = () => {
  const { getSectionImage } = usePageSections('hireUs');
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', preferredContact: 'Phone',
    propertyType: '', service: '', projectSize: '', startDate: '', budget: '',
    description: '', address: '', accessNotes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const submissions = JSON.parse(localStorage.getItem('projectSubmissions') || '[]');
    submissions.push({ ...formData, date: new Date().toISOString() });
    localStorage.setItem('projectSubmissions', JSON.stringify(submissions));
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const trustIcons = [
    { icon: Shield, text: 'Free Quote if you in Harare' },
    { icon: PenTool, text: 'Custom Designs' },
    { icon: Zap, text: 'Fast Turnaround' },
    { icon: Map, text: 'Harare-Based' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>Hire Us - PrimeScape Paving</title>
        <meta name="description" content="Submit your project details for a free quote from PrimeScape." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="hireUs"
        title="Start Your Project"
        subtitle="Tell us about your vision, and we'll bring it to life."
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="h-[60vh] min-h-[500px]"
      />

      {/* Trust Bar */}
      <section className="bg-[hsl(180,100%,39%)] py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {trustIcons.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-white font-bold">
                <item.icon size={24} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          {isSubmitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-xl p-12 text-center border-t-4 border-[hsl(180,100%,39%)]">
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 size={60} className="text-green-500" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank you! We received your request.</h2>
              <p className="text-gray-600 mb-8 text-lg">PrimeScape will contact you within 24 hours with your free quote.</p>
              <Link to="/" className="inline-block px-8 py-3 bg-gray-900 text-white font-bold rounded-full hover:bg-[hsl(180,100%,39%)] transition-colors">
                Back to Home
              </Link>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-t-4 border-[hsl(180,100%,39%)]">
              <form onSubmit={handleSubmit} className="space-y-10">
                
                {/* Section 1: Details */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">1. Your Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Contact Method</label>
                      <div className="flex space-x-6 mt-3">
                        <label className="flex items-center space-x-2 cursor-pointer text-gray-800">
                          <input type="radio" name="preferredContact" value="Phone" checked={formData.preferredContact === 'Phone'} onChange={handleChange} className="text-[hsl(180,100%,39%)] focus:ring-[hsl(180,100%,39%)]" />
                          <span>Phone</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer text-gray-800">
                          <input type="radio" name="preferredContact" value="WhatsApp" checked={formData.preferredContact === 'WhatsApp'} onChange={handleChange} className="text-[hsl(180,100%,39%)] focus:ring-[hsl(180,100%,39%)]" />
                          <span>WhatsApp</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer text-gray-800">
                          <input type="radio" name="preferredContact" value="Email" checked={formData.preferredContact === 'Email'} onChange={handleChange} className="text-[hsl(180,100%,39%)] focus:ring-[hsl(180,100%,39%)]" />
                          <span>Email</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Project */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">2. Your Project</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Property Type *</label>
                      <select name="propertyType" required value={formData.propertyType} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all">
                        <option value="">Select type</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Industrial">Industrial</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Service Required *</label>
                      <select name="service" required value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all">
                        <option value="">Select service</option>
                        <option value="Driveway Paving">Driveway Paving</option>
                        <option value="Brick & Concrete">Brick & Concrete</option>
                        <option value="3D Paving Designs">3D Paving Designs</option>
                        <option value="Garden & Landscape">Garden & Landscape</option>
                        <option value="Repairs">Repairs & Renovations</option>
                        <option value="Maintenance">Yard Maintenance</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Size (m²)</label>
                      <input type="text" name="projectSize" placeholder="e.g. 150" value={formData.projectSize} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Start Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Budget Range</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <select name="budget" value={formData.budget} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all">
                          <option value="">Select budget range</option>
                          <option value="Under $500">Under $500</option>
                          <option value="$500 - $2,000">$500 - $2,000</option>
                          <option value="$2,000 - $5,000">$2,000 - $5,000</option>
                          <option value="$5,000+">$5,000+</option>
                          <option value="Not Sure">Not Sure / Need Quote</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Description */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">3. Project Description</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Description *</label>
                      <textarea name="description" required rows="4" placeholder="Please describe what you're looking to achieve..." value={formData.description} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all resize-none"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Upload Photos (Max 5 files, JPG/PNG)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[hsl(180,100%,39%)] transition-colors bg-gray-50 cursor-pointer relative">
                        <input type="file" multiple accept="image/jpeg, image/png" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                        <p className="text-gray-600 text-sm">Click or drag files here to upload</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 4: Location */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">4. Location</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Street Address / Area in Harare *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input type="text" name="address" required placeholder="e.g. 123 Borrowdale Road, Borrowdale" value={formData.address} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Access Notes (Optional)</label>
                      <input type="text" name="accessNotes" placeholder="e.g. Gated community, narrow driveway, dogs on property" value={formData.accessNotes} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all" />
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full py-4 bg-[hsl(180,100%,39%)] text-white font-bold text-xl rounded-lg hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                  Submit Project Request
                </button>
              </form>
            </motion.div>
          )}

          {/* Contact Alternatives */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Other Ways to Reach Us</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <a href="tel:+263781065482" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[hsl(180,100%,39%)] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <Phone className="mx-auto mb-3 text-[hsl(180,100%,39%)] group-hover:scale-110 transition-transform" size={32} />
                <p className="font-bold">Anotidaishe</p>
                <p className="text-sm text-gray-500">+263 78 106 5482</p>
              </a>
              <a href="tel:+263712272508" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[hsl(180,100%,39%)] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <Phone className="mx-auto mb-3 text-[hsl(180,100%,39%)] group-hover:scale-110 transition-transform" size={32} />
                <p className="font-bold">Talent</p>
                <p className="text-sm text-gray-500">+263 712 272508</p>
              </a>
              <a href="https://wa.me/263781065482" target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#25D366] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <MessageCircle className="mx-auto mb-3 text-[#25D366] group-hover:scale-110 transition-transform" size={32} />
                <p className="font-bold">WhatsApp</p>
                <p className="text-sm text-gray-500">Chat with us</p>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61589931214749" target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#1877F2] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <Facebook className="mx-auto mb-3 text-[#1877F2] group-hover:scale-110 transition-transform" size={32} />
                <p className="font-bold">Facebook</p>
                <p className="text-sm text-gray-500">Follow our work</p>
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default HireUsPage;