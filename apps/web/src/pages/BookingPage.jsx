import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Calendar, Clock, User, Mail, Phone, MessageCircle } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';

const BookingPage = () => {
  const { getSectionImage } = usePageSections('booking');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [minDate, setMinDate] = useState('');
  const [maxDate, setMaxDate] = useState('');
  const [timeSlots, setTimeSlots] = useState([]);

  useEffect(() => {
    // Set min and max dates
    const today = new Date();
    const max = new Date();
    max.setDate(today.getDate() + 90);

    const formatDate = (date) => {
      const d = new Date(date);
      let month = '' + (d.getMonth() + 1);
      let day = '' + d.getDate();
      const year = d.getFullYear();

      if (month.length < 2) month = '0' + month;
      if (day.length < 2) day = '0' + day;

      return [year, month, day].join('-');
    };

    setMinDate(formatDate(today));
    setMaxDate(formatDate(max));

    // Generate time slots (7:00 AM to 5:00 PM, 30 min intervals)
    const slots = [];
    for (let hour = 7; hour <= 17; hour++) {
      for (let min = 0; min < 60; min += 30) {
        if (hour === 17 && min > 0) continue; // Stop at 5:00 PM
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour;
        const displayMin = min === 0 ? '00' : '30';
        slots.push(`${displayHour}:${displayMin} ${ampm}`);
      }
    }
    setTimeSlots(slots);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const min = new Date(minDate);
      const max = new Date(maxDate);
      // Reset time for accurate date comparison
      selectedDate.setHours(0,0,0,0);
      min.setHours(0,0,0,0);
      max.setHours(0,0,0,0);
      
      if (selectedDate < min || selectedDate > max) {
        newErrors.date = 'Date must be within the next 90 days';
      }
    }

    if (!formData.time) newErrors.time = 'Time is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const bookings = JSON.parse(localStorage.getItem('siteBookings') || '[]');
      const newBooking = { ...formData, id: Date.now(), status: 'pending' };
      bookings.push(newBooking);
      localStorage.setItem('siteBookings', JSON.stringify(bookings));
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>Book a Site Visit - PrimeScape Paving</title>
        <meta name="description" content="Schedule a free consultation and site visit with PrimeScape Paving & Landscaping." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="booking"
        title="Book Your Site Visit"
        subtitle="Schedule a free consultation with our team"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="h-[50vh] min-h-[400px]"
      />

      {/* Booking Form Section */}
      <section className="py-20 relative z-20 -mt-20">
        <div className="container mx-auto px-4 max-w-3xl">
          
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="bg-white rounded-2xl shadow-xl p-10 md:p-16 text-center border-t-4 border-[hsl(180,100%,39%)]"
            >
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 size={50} className="text-green-500" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking confirmed!</h2>
              <p className="text-gray-600 mb-8 text-lg">We'll contact you shortly to confirm the appointment details.</p>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left max-w-md mx-auto border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Booking Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <User size={18} className="mr-3 text-[hsl(180,100%,39%)]" />
                    <span>{formData.name}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Mail size={18} className="mr-3 text-[hsl(180,100%,39%)]" />
                    <span>{formData.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar size={18} className="mr-3 text-[hsl(180,100%,39%)]" />
                    <span>{new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock size={18} className="mr-3 text-[hsl(180,100%,39%)]" />
                    <span>{formData.time}</span>
                  </div>
                </div>
              </div>

              <Link to="/" className="inline-block px-8 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                Back to Home
              </Link>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-t-4 border-[hsl(180,100%,39%)]"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
                      <input 
                        type="text" 
                        name="name" 
                        placeholder="Your full name"
                        value={formData.name} 
                        onChange={handleChange} 
                        className={`w-full pl-12 pr-4 py-3 rounded-lg bg-gray-50 border ${errors.name ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all`} 
                      />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
                      <input 
                        type="email" 
                        name="email" 
                        placeholder="your@email.com"
                        value={formData.email} 
                        onChange={handleChange} 
                        className={`w-full pl-12 pr-4 py-3 rounded-lg bg-gray-50 border ${errors.email ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all`} 
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-3.5 text-gray-400" size={20} />
                      <input 
                        type="date" 
                        name="date" 
                        min={minDate}
                        max={maxDate}
                        value={formData.date} 
                        onChange={handleChange} 
                        className={`w-full pl-12 pr-4 py-3 rounded-lg bg-gray-50 border ${errors.date ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all`} 
                      />
                    </div>
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Time *</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-3.5 text-gray-400" size={20} />
                      <select 
                        name="time" 
                        value={formData.time} 
                        onChange={handleChange} 
                        className={`w-full pl-12 pr-4 py-3 rounded-lg bg-gray-50 border ${errors.time ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[hsl(180,100%,39%)] focus:ring-2 focus:ring-[hsl(180,100%,39%)]/20 outline-none transition-all appearance-none`}
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                    {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full py-4 bg-[hsl(180,100%,39%)] text-white font-bold text-lg rounded-lg hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
                  >
                    Confirm Booking <span className="ml-2">→</span>
                  </button>
                  <p className="text-center text-gray-500 text-sm mt-4">
                    Your booking will be confirmed within 48 hours.
                  </p>
                </div>
              </form>
            </motion.div>
          )}

          {/* Contact Alternatives */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Need immediate assistance?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <a href="tel:+263781065482" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[hsl(180,100%,39%)] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <Phone className="mx-auto mb-3 text-[hsl(180,100%,39%)] group-hover:scale-110 transition-transform" size={28} />
                <p className="font-bold">Call Anotidaishe</p>
                <p className="text-sm text-gray-500">+263 78 106 5482</p>
              </a>
              <a href="tel:+263712272508" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[hsl(180,100%,39%)] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <Phone className="mx-auto mb-3 text-[hsl(180,100%,39%)] group-hover:scale-110 transition-transform" size={28} />
                <p className="font-bold">Call Talent</p>
                <p className="text-sm text-gray-500">+263 712 272508</p>
              </a>
              <a href="https://wa.me/263781065482" target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#25D366] hover:shadow-md text-gray-800 transition-all duration-300 group">
                <MessageCircle className="mx-auto mb-3 text-[#25D366] group-hover:scale-110 transition-transform" size={28} />
                <p className="font-bold">WhatsApp</p>
                <p className="text-sm text-gray-500">Chat with us</p>
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default BookingPage;