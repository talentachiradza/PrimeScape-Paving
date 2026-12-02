import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Lightbulb, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const ExpertiseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [relatedItems, setRelatedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpertiseAndRelated = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Fetch main item
      const record = await pb.collection('expertise').getOne(id, { $autoCancel: false });
      setItem(record);

      // Fetch related items (up to 3, excluding the current one)
      const relatedRecords = await pb.collection('expertise').getList(1, 3, {
        filter: `id != "${id}"`,
        sort: '-created',
        $autoCancel: false
      });
      setRelatedItems(relatedRecords.items);
    } catch (err) {
      console.error('Error fetching expertise item:', err);
      setError('Failed to load expertise details.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExpertiseAndRelated();

    const setupSubscription = async () => {
      try {
        await pb.collection('expertise').subscribe(id, function (e) {
          if (e.action === 'update') {
            setItem(e.record);
          } else if (e.action === 'delete') {
            navigate('/expertise');
          }
        });
      } catch (err) {
        console.error('Subscription error:', err);
      }
    };

    setupSubscription();

    return () => {
      pb.collection('expertise').unsubscribe(id).catch(console.error);
    };
  }, [id, navigate]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{item ? `${item.title} - Expertise` : 'Expertise Details'}</title>
      </Helmet>

      <Header />

      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <button onClick={() => navigate('/expertise')} className="back-btn mb-12">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Expertise
          </button>

          {isLoading ? (
            <div className="space-y-8">
              <Skeleton className="w-24 h-24 rounded-2xl" />
              <Skeleton className="h-12 w-3/4" />
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ) : error ? (
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button onClick={fetchExpertiseAndRelated} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          ) : item ? (
            <>
              <article className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-lg mb-16">
                <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                  {item.icon ? (
                    <img 
                      src={pb.files.getUrl(item, item.icon)} 
                      alt={item.title} 
                      className="w-16 h-16 object-contain"
                    />
                  ) : (
                    <Lightbulb className="w-12 h-12 text-primary" />
                  )}
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
                  {item.title}
                </h1>
                
                <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {item.description || "No description provided for this area of expertise."}
                </div>
              </article>

              {relatedItems.length > 0 && (
                <section className="pt-8 border-t border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-8">More of Our Expertise</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedItems.map((related) => (
                      <Link 
                        key={related.id} 
                        to={`/expertise/${related.id}`}
                        className="bg-muted rounded-2xl p-6 border border-border hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                      >
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                          {related.icon ? (
                            <img 
                              src={pb.files.getUrl(related, related.icon)} 
                              alt={related.title} 
                              className="w-8 h-8 object-contain"
                            />
                          ) : (
                            <Lightbulb className="w-6 h-6" />
                          )}
                        </div>
                        <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">{related.title}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">{related.description}</p>
                        <div className="text-primary text-sm font-semibold flex items-center mt-auto">
                          Read More <ArrowRight className="w-3 h-3 ml-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : null}
        </div>
      </main>

      <Footer />
    </motion.div>
  );
};

export default ExpertiseDetailPage;