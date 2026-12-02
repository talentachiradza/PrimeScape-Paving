import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Droplets, Leaf, Trash2, Scissors, Calendar, ClipboardCheck } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const MaintenancePage = () => {
  const services = [
    {
      icon: Droplets,
      title: 'Paving Pressure Washing',
      description:
        'Professional high-pressure cleaning to remove dirt, grime, oil stains, and algae. Restore your paving to its original beauty with our expert pressure washing services.',
    },
    {
      icon: Leaf,
      title: 'Weed & Moss Removal',
      description:
        'Thorough removal of weeds and moss from paving joints and surfaces. We use effective treatments to prevent regrowth and keep your paving looking pristine.',
    },
    {
      icon: Trash2,
      title: 'Garden Refuse Removal',
      description:
        'Complete garden waste removal services. We collect and dispose of leaves, branches, grass clippings, and other garden debris responsibly.',
    },
    {
      icon: Scissors,
      title: 'Lawn Mowing & Trimming',
      description:
        'Regular lawn mowing and edge trimming services. Keep your lawn neat, healthy, and well-maintained with our professional lawn care.',
    },
    {
      icon: Calendar,
      title: 'Seasonal Clean-Ups',
      description:
        'Comprehensive seasonal maintenance including spring and autumn clean-ups. Prepare your outdoor spaces for the changing seasons with our thorough cleaning services.',
    },
    {
      icon: ClipboardCheck,
      title: 'Ongoing Maintenance Plans',
      description:
        'Customized maintenance packages tailored to your needs. Regular scheduled visits to keep your outdoor spaces in perfect condition year-round.',
    },
  ];

  const maintenancePlans = [
    {
      name: 'Basic Plan',
      frequency: 'Monthly',
      features: ['Lawn mowing', 'Edge trimming', 'Basic weed removal', 'Garden refuse removal'],
    },
    {
      name: 'Standard Plan',
      frequency: 'Bi-weekly',
      features: [
        'Lawn mowing & trimming',
        'Weed & moss removal',
        'Garden refuse removal',
        'Pressure washing (quarterly)',
      ],
    },
    {
      name: 'Premium Plan',
      frequency: 'Weekly',
      features: [
        'Full lawn care',
        'Complete weed control',
        'Garden refuse removal',
        'Pressure washing (monthly)',
        'Seasonal clean-ups',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Yard Cleaning & Maintenance - PrimeScape Paving & Landscaping</title>
        <meta
          name="description"
          content="Professional yard cleaning and maintenance services in Harare. Pressure washing, weed removal, lawn care, garden refuse removal, and ongoing maintenance plans."
        />
      </Helmet>

      <Header />

      {/* Page Banner */}
      <section className="relative pt-32 pb-20 gradient-cyan-blue">
        <div className="container mx-auto px-4 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-shadow"
          >
            Yard Cleaning & Maintenance
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-shadow"
          >
            Keep Your Outdoor Spaces Pristine Year-Round
          </motion.p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(220,80%,18%)] mb-4">
              Professional Maintenance Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive cleaning and maintenance solutions for your outdoor spaces
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-[hsl(180,100%,50%)] hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="bg-gradient-to-br from-[hsl(180,100%,50%)] to-[hsl(220,80%,50%)] p-4 rounded-full">
                    <service.icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[hsl(220,80%,18%)]">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Plans Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(220,80%,18%)] mb-4">
              Maintenance Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose a plan that fits your needs and budget
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {maintenancePlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[hsl(180,100%,50%)] hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <h3 className="text-2xl font-bold text-[hsl(220,80%,18%)] mb-2">{plan.name}</h3>
                <p className="text-[hsl(180,100%,50%)] font-semibold mb-6">{plan.frequency}</p>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <ClipboardCheck size={20} className="text-[hsl(180,100%,50%)] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    alert(
                      '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀'
                    )
                  }
                  className="w-full mt-8 px-6 py-3 gradient-cyan-blue text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Select Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(220,80%,18%)] mb-6">
              Ready for a Cleaner Outdoor Space?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Contact us today to schedule your first maintenance service or discuss a custom
              maintenance plan.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 gradient-cyan-blue text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Schedule Your Service
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default MaintenancePage;