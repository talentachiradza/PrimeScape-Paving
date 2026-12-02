import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Compass, Sprout, Frame as Fence, Droplets, Grid3x3, Waves } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';

const GardenDesignPage = () => {
  const services = [
    {
      icon: Compass,
      title: 'Garden Planning & Design',
      description:
        'Professional landscape design services from concept to completion. We create detailed plans that maximize your outdoor space potential while reflecting your personal style and functional needs.',
    },
    {
      icon: Sprout,
      title: 'Lawn & Turf Installation',
      description:
        'Expert installation of premium quality lawns and turf. We prepare the ground properly, select the right grass varieties for Harare\'s climate, and ensure healthy establishment.',
    },
    {
      icon: Fence,
      title: 'Retaining Walls & Edging',
      description:
        'Structural and decorative retaining walls that prevent erosion and create level planting areas. Professional edging solutions that define garden beds and pathways beautifully.',
    },
    {
      icon: Waves,
      title: 'Outdoor Feature Construction',
      description:
        'Custom-built outdoor features including water features, fire pits, pergolas, and decorative elements. Transform your garden into a unique outdoor living space.',
    },
    {
      icon: Grid3x3,
      title: 'Decorative Paving Tiles',
      description:
        'Beautiful decorative paving tiles for pathways, patios, and garden accents. Choose from a wide range of colors, patterns, and textures to complement your landscape design.',
    },
    {
      icon: Droplets,
      title: 'Irrigation Systems',
      description:
        'Professional irrigation system design and installation. Efficient watering solutions including drip irrigation, sprinkler systems, and automated timers to keep your garden thriving.',
    },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Garden & Landscape Design - PrimeScape Paving & Landscaping</title>
        <meta
          name="description"
          content="Professional garden and landscape design services in Harare. From planning to installation, we create beautiful outdoor spaces with lawns, retaining walls, features, and irrigation."
        />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="gardenDesign"
        title="Garden & Landscape Design"
        subtitle="Transform Your Outdoor Space Into a Living Masterpiece"
        defaultFallback=""
        heightClass="pt-40 pb-32"
      />

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Garden Design Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From initial concept to final installation, we handle every aspect of your garden
              transformation
            </p>
          </motion.div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 items-center`}
              >
                <div className="lg:w-1/2">
                  <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-[hsl(180,100%,39%)] hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-[hsl(180,100%,39%)] to-[hsl(180,100%,45%)] p-4 rounded-full flex-shrink-0">
                        <service.icon size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <div className="bg-gradient-to-br from-[hsl(180,100%,39%)] to-[hsl(180,100%,45%)] rounded-lg p-1">
                    <div className="bg-white rounded-lg p-8 h-full flex items-center justify-center">
                      <service.icon size={120} className="text-gray-900 opacity-10" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Create Your Dream Garden?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let our expert team transform your outdoor space into a beautiful, functional garden
              that you'll enjoy for years to come.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-[hsl(180,100%,39%)] text-white font-semibold rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Schedule a Consultation
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default GardenDesignPage;