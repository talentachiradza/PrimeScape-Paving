import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Wrench, Move, Hammer, Shield, Droplet, RefreshCw } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const RepairsPage = () => {
  const services = [
    {
      icon: Wrench,
      title: 'Paver Replacement',
      description:
        'Expert replacement of damaged, cracked, or stained pavers. We match existing colors and patterns to ensure seamless repairs that blend perfectly with your current paving.',
    },
    {
      icon: Move,
      title: 'Re-levelling & Re-laying',
      description:
        'Professional re-levelling of sunken or uneven paving. We lift, re-prepare the base, and re-lay pavers to restore proper drainage and eliminate trip hazards.',
    },
    {
      icon: Hammer,
      title: 'Joint Repair & Repointing',
      description:
        'Comprehensive joint repair and repointing services. We remove old, damaged jointing sand and replace it with quality materials to prevent weed growth and maintain structural integrity.',
    },
    {
      icon: Shield,
      title: 'Edge Restraint Repair',
      description:
        'Repair and replacement of damaged edge restraints. Proper edge restraints are crucial for preventing paver movement and maintaining the integrity of your paved areas.',
    },
    {
      icon: Droplet,
      title: 'Surface Sealing & Protection',
      description:
        'Professional sealing services to protect your paving from stains, weathering, and wear. Enhances color and provides long-lasting protection against the elements.',
    },
    {
      icon: RefreshCw,
      title: 'Full Driveway Renovation',
      description:
        'Complete driveway renovation services. From lifting and re-laying to complete redesign, we restore your driveway to like-new condition or transform it entirely.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Paving Repairs & Renovations - PrimeScape Paving & Landscaping</title>
        <meta
          name="description"
          content="Professional paving repair services in Harare. Paver replacement, re-levelling, joint repair, edge restraints, sealing, and complete driveway renovations."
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
            Paving Repairs & Renovations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-shadow"
          >
            Restore Your Paving to Like-New Condition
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
              Expert Repair Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional solutions for all your paving repair and renovation needs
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

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(220,80%,18%)] mb-8 text-center">
              Why Choose PrimeScape for Repairs?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="bg-[hsl(180,100%,50%)] rounded-full p-2 flex-shrink-0">
                  <Shield size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[hsl(220,80%,18%)] mb-1">Quality Workmanship</h3>
                  <p className="text-gray-600">
                    Expert repairs that last, using quality materials and proven techniques.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-[hsl(180,100%,50%)] rounded-full p-2 flex-shrink-0">
                  <Shield size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[hsl(220,80%,18%)] mb-1">Color Matching</h3>
                  <p className="text-gray-600">
                    We match existing pavers perfectly for seamless repairs.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-[hsl(180,100%,50%)] rounded-full p-2 flex-shrink-0">
                  <Shield size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[hsl(220,80%,18%)] mb-1">Fast Turnaround</h3>
                  <p className="text-gray-600">
                    Efficient service that minimizes disruption to your property.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-[hsl(180,100%,50%)] rounded-full p-2 flex-shrink-0">
                  <Shield size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[hsl(220,80%,18%)] mb-1">Warranty Backed</h3>
                  <p className="text-gray-600">
                    All repair work comes with our quality guarantee.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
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
              Need Paving Repairs?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Contact us today for a free assessment and quote. We'll restore your paving to
              perfect condition.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 gradient-cyan-blue text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Request a Free Assessment
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default RepairsPage;