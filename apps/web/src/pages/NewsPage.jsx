import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, AlertCircle, RefreshCw, Newspaper, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const NewsPage = () => {
  const { getSectionImage } = usePageSections('news');
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await pb.collection('news').getList(1, 100, {
        sort: '-date,-created',
        $autoCancel: false
      });
      setNews(result.items);
    } catch (err) {
      console.error('Error fetching news:', err);
      setError('Failed to load news articles. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();

    pb.collection('news').subscribe('*', function (e) {
      if (e.action === 'create') {
        setNews((prev) => [e.record, ...prev].sort((a, b) => new Date(b.date || b.created) - new Date(a.date || a.created)));
      } else if (e.action === 'update') {
        setNews((prev) => prev.map((n) => (n.id === e.record.id ? e.record : n)));
      } else if (e.action === 'delete') {
        setNews((prev) => prev.filter((n) => n.id !== e.record.id));
      }
    });

    return () => {
      pb.collection('news').unsubscribe('*');
    };
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>News & Updates - PrimeScape Paving</title>
        <meta name="description" content="Latest news, tips, and updates from PrimeScape Paving." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="news"
        title="News & Updates"
        subtitle="Latest Insights, Tips, and Company News"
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
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-20 w-full mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchNews} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          ) : news.length === 0 ? (
            <div className="empty-state">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Newspaper className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No News Yet</h3>
              <p className="text-muted-foreground max-w-md">
                We haven't published any news articles yet. Check back soon for updates!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {news.map((article, idx) => (
                <motion.article 
                  key={article.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg card-hover-effect border border-border flex flex-col group"
                >
                  <Link to={`/news/${article.id}`} className="relative h-64 overflow-hidden bg-muted block">
                    {article.image ? (
                      <img 
                        src={pb.files.getUrl(article, article.image)} 
                        alt={article.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        loading="lazy" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted group-hover:scale-105 transition-transform duration-500">
                        <Newspaper className="w-12 h-12 text-muted-foreground/30" />
                      </div>
                    )}
                    {article.category && (
                      <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
                        {article.category}
                      </div>
                    )}
                  </Link>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <Link to={`/news/${article.id}`}>
                      <h3 className="text-2xl font-bold text-card-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                    </Link>
                    
                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground font-medium">
                      {article.date && (
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-2 text-primary" />
                          {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                      )}
                      {article.author && (
                        <div className="flex items-center">
                          <User size={16} className="mr-2 text-primary" />
                          {article.author}
                        </div>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground flex-grow leading-relaxed line-clamp-3 mb-6">
                      {article.description}
                    </p>

                    <Link 
                      to={`/news/${article.id}`}
                      className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors mt-auto"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default NewsPage;