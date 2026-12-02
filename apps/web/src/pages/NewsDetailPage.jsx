import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Tag, AlertCircle, RefreshCw, Newspaper } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticle = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const record = await pb.collection('news').getOne(id, { $autoCancel: false });
      setArticle(record);
    } catch (err) {
      console.error('Error fetching article:', err);
      setError('Failed to load the article. It may have been removed.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [id]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col">
      <Helmet>
        <title>{article ? `${article.title} - PrimeScape Paving` : 'News Article'}</title>
      </Helmet>

      <Header />

      <main className="flex-grow pt-24 pb-20 bg-background">
        {isLoading ? (
          <div className="container max-w-4xl mx-auto px-4">
            <Skeleton className="w-full h-[40vh] md:h-[60vh] rounded-b-3xl mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        ) : error ? (
          <div className="container max-w-4xl mx-auto px-4 pt-20">
            <button onClick={() => navigate('/news')} className="back-btn">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to News
            </button>
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchArticle} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          </div>
        ) : article ? (
          <article>
            {article.image ? (
              <img 
                src={pb.files.getUrl(article, article.image)} 
                alt={article.title} 
                className="detail-hero-img"
              />
            ) : (
              <div className="w-full h-[40vh] md:h-[60vh] bg-muted flex items-center justify-center rounded-b-3xl shadow-lg">
                <Newspaper className="w-24 h-24 text-muted-foreground/30" />
              </div>
            )}

            <div className="container max-w-4xl mx-auto px-4 mt-8">
              <button onClick={() => navigate('/news')} className="back-btn">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to News
              </button>

              <div className="mb-8">
                {article.category && (
                  <span className="inline-block bg-primary/10 text-primary text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
                    {article.category}
                  </span>
                )}
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  {article.title}
                </h1>
                
                <div className="flex flex-wrap gap-6 text-muted-foreground font-medium border-b border-border pb-6">
                  {article.date && (
                    <div className="flex items-center">
                      <Calendar size={18} className="mr-2 text-primary" />
                      {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                  )}
                  {article.author && (
                    <div className="flex items-center">
                      <User size={18} className="mr-2 text-primary" />
                      {article.author}
                    </div>
                  )}
                </div>
              </div>

              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                {article.description.split('\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        ) : null}
      </main>

      <Footer />
    </motion.div>
  );
};

export default NewsDetailPage;