import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, DollarSign, CheckCircle, AlertCircle, RefreshCw, Settings } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const ServiceDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchService = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const record = await pb.collection('services').getOne(id, { $autoCancel: false });
      setService(record);
    } catch (err) {
      console.error('Error fetching service:', err);
      setError('Failed to load the service details.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchService();
  }, [id]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col">
      <Helmet>
        <title>{service ? `${service.serviceName} - PrimeScape Paving` : 'Service Details'}</title>
      </Helmet>

      <Header />

      <main className="flex-grow pt-24 pb-20 bg-background">
        {isLoading ? (
          <div className="container max-w-5xl mx-auto px-4">
            <Skeleton className="w-full h-[40vh] md:h-[50vh] rounded-b-3xl mb-8" />
            <Skeleton className="h-12 w-1/2 mb-4" />
            <Skeleton className="h-6 w-1/3 mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        ) : error ? (
          <div className="container max-w-5xl mx-auto px-4 pt-20">
            <button onClick={() => navigate('/services')} className="back-btn">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
            </button>
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchService} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          </div>
        ) : service ? (
          <article>
            {service.image ? (
              <img 
                src={pb.files.getUrl(service, service.image)} 
                alt={service.serviceName} 
                className="detail-hero-img"
              />
            ) : (
              <div className="w-full h-[40vh] md:h-[50vh] bg-muted flex items-center justify-center rounded-b-3xl shadow-lg">
                <Settings className="w-24 h-24 text-muted-foreground/30" />
              </div>
            )}

            <div className="container max-w-5xl mx-auto px-4 mt-8">
              <button onClick={() => navigate('/services')} className="back-btn">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                  <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                    {service.serviceName}
                  </h1>
                  
                  <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed mb-10">
                    {service.description?.split('\n').map((paragraph, idx) => (
                      <p key={idx} className="mb-4">{paragraph}</p>
                    ))}
                  </div>

                  {service.features && Array.isArray(service.features) && service.features.length > 0 && (
                    <div className="mb-10">
                      <h3 className="text-2xl font-bold text-foreground mb-6">Key Features</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-card border border-border rounded-2xl p-8 shadow-lg sticky top-32">
                    <h3 className="text-xl font-bold text-card-foreground mb-6 border-b border-border pb-4">Service Details</h3>
                    
                    <div className="space-y-6 mb-8">
                      {service.pricing !== null && service.pricing !== undefined && (
                        <div className="flex items-center">
                          <div className="bg-primary/10 p-3 rounded-xl mr-4">
                            <DollarSign className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Starting From</p>
                            <p className="text-2xl font-bold text-foreground">${service.pricing}</p>
                          </div>
                        </div>
                      )}
                      
                      {service.duration && (
                        <div className="flex items-center">
                          <div className="bg-primary/10 p-3 rounded-xl mr-4">
                            <Clock className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Est. Duration</p>
                            <p className="text-xl font-bold text-foreground">{service.duration}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <Link 
                      to={`/hire-us?service=${encodeURIComponent(service.serviceName)}`}
                      className="block w-full py-4 bg-primary text-primary-foreground text-center font-bold rounded-xl hover:brightness-110 transition-all duration-300 shadow-md active:scale-[0.98]"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : null}
      </main>

      <Footer />
    </motion.div>
  );
};

export default ServiceDetailPage;