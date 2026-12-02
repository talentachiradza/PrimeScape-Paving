import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, RefreshCw, Settings, Clock, DollarSign, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { usePageSections } from '@/hooks/usePageSections.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const ServicesPage = () => {
  const location = useLocation();
  const [sectionVideo, setSectionVideo] = useState("");
  const { getSectionImage } = usePageSections('services');
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const y = element.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  useEffect(() => {
    pb.collection('videos').getFirstListItem('heroPage="services"', { $autoCancel: false })
      .then(record => {
        if(record.videoFile) setSectionVideo(pb.files.getUrl(record, record.videoFile));
      })
      .catch(err => console.log("No services video found"));
  }, []);

  const fetchServices = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await pb.collection('services').getList(1, 100, {
        sort: '-created',
        $autoCancel: false
      });
      setServices(result.items);
    } catch (err) {
      console.error('Error fetching services:', err);
      setError('Failed to load services. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();

    pb.collection('services').subscribe('*', function (e) {
      if (e.action === 'create') {
        setServices((prev) => [e.record, ...prev]);
      } else if (e.action === 'update') {
        setServices((prev) => prev.map((s) => (s.id === e.record.id ? e.record : s)));
      } else if (e.action === 'delete') {
        setServices((prev) => prev.filter((s) => s.id !== e.record.id));
      }
    });

    return () => {
      pb.collection('services').unsubscribe('*');
    };
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Our Services - PrimeScape Paving</title>
        <meta name="description" content="Complete Paving & Landscaping Solutions in Harare." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="services"
        title="Our Services"
        subtitle="Complete Paving & Landscaping Solutions"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      <section className="py-24 bg-background">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton-card h-[500px]">
                  <Skeleton className="h-64 w-full rounded-none" />
                  <div className="p-8 flex flex-col flex-grow space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-20 w-full mt-4" />
                    <Skeleton className="h-12 w-full mt-auto rounded-lg" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchServices} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          ) : services.length === 0 ? (
            <div className="empty-state">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Settings className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No Services Available</h3>
              <p className="text-muted-foreground max-w-md">
                We are currently updating our service offerings. Please check back soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {services.map((service, idx) => (
                <motion.div 
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg card-hover-effect border border-border flex flex-col group"
                >
                  <Link to={`/service/${service.id}`} className="relative h-64 overflow-hidden bg-muted block">
                    {service.image ? (
                      <img 
                        src={pb.files.getUrl(service, service.image)} 
                        alt={service.serviceName} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        loading="lazy" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted group-hover:scale-105 transition-transform duration-500">
                        <Settings className="w-12 h-12 text-muted-foreground/30" />
                      </div>
                    )}
                  </Link>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <Link to={`/service/${service.id}`}>
                      <h3 className="text-2xl font-bold text-card-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                        {service.serviceName}
                      </h3>
                    </Link>
                    
                    <p className="text-muted-foreground flex-grow leading-relaxed line-clamp-3 mb-6">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-6">
                      {service.pricing !== null && service.pricing !== undefined && (
                        <div className="flex items-center text-sm font-medium text-foreground bg-muted px-3 py-1.5 rounded-lg">
                          <DollarSign className="w-4 h-4 text-primary mr-1" />
                          From ${service.pricing}
                        </div>
                      )}
                      {service.duration && (
                        <div className="flex items-center text-sm font-medium text-foreground bg-muted px-3 py-1.5 rounded-lg">
                          <Clock className="w-4 h-4 text-primary mr-1" />
                          {service.duration}
                        </div>
                      )}
                    </div>

                    <Link 
                      to={`/service/${service.id}`}
                      className="w-full text-center py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300 mt-auto"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-card"
          >
            {sectionVideo ? (
              <video 
                controls 
                className="w-full h-[450px] object-cover bg-black"
              >
                <source src={sectionVideo} type="video/mp4" />
                <source src={sectionVideo} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="w-full h-[450px] bg-muted flex items-center justify-center text-muted-foreground">
                <p className="text-xl font-medium">No video available</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background text-center">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-foreground mb-8"
          >
            Need Professional Help?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact" className="inline-block px-10 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:brightness-110 hover:shadow-lg transition-all duration-300 text-lg active:scale-[0.98]">
              Talk To Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default ServicesPage;