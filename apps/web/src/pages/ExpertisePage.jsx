import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Lightbulb, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const ExpertisePage = () => {
  const [expertise, setExpertise] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpertise = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const records = await pb.collection('expertise').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setExpertise(records);
    } catch (err) {
      console.error('Error fetching expertise:', err);
      setError('Failed to load our expertise. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExpertise();

    const setupSubscription = async () => {
      try {
        await pb.collection('expertise').subscribe('*', function (e) {
          if (e.action === 'create') {
            setExpertise((prev) => [e.record, ...prev]);
          } else if (e.action === 'update') {
            setExpertise((prev) => prev.map((item) => (item.id === e.record.id ? e.record : item)));
          } else if (e.action === 'delete') {
            setExpertise((prev) => prev.filter((item) => item.id !== e.record.id));
          }
        });
      } catch (err) {
        console.error('Subscription error:', err);
      }
    };

    setupSubscription();

    return () => {
      pb.collection('expertise').unsubscribe('*').catch(console.error);
    };
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Our Expertise - PrimeScape Paving</title>
        <meta name="description" content="Discover our areas of expertise in paving and landscaping." />
      </Helmet>

      <Header />

      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">Our Expertise</h1>
            <p className="text-lg text-muted-foreground">
              Built on years of industry experience, our specialized skills ensure your paving and landscaping projects are handled with ultimate precision and care.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton-card p-8 min-h-[300px]">
                  <Skeleton className="h-16 w-16 rounded-2xl mb-6" />
                  <Skeleton className="h-8 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-8" />
                  <Skeleton className="h-10 w-32 mt-auto" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="error-state max-w-2xl mx-auto">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button onClick={fetchExpertise} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          ) : expertise.length === 0 ? (
            <div className="empty-state max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Lightbulb className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No Expertise Listed Yet</h3>
              <p className="text-muted-foreground">Check back soon for updates.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {expertise.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-lg transition-all duration-300 flex flex-col group"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    {item.icon ? (
                      <img 
                        src={pb.files.getUrl(item, item.icon)} 
                        alt={item.title} 
                        className="w-10 h-10 object-contain"
                      />
                    ) : (
                      <Lightbulb className="w-8 h-8" />
                    )}
                  </div>
                  
                  <Link to={`/expertise/${item.id}`}>
                    <h3 className="text-2xl font-bold text-card-foreground mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                  </Link>
                  
                  <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed flex-grow">
                    {item.description}
                  </p>
                  
                  <Link 
                    to={`/expertise/${item.id}`}
                    className="inline-flex items-center font-semibold text-primary hover:text-primary/80 transition-colors mt-auto w-fit"
                  >
                    Read More <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </motion.div>
  );
};

export default ExpertisePage;