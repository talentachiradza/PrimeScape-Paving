import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { History, AlertCircle, RefreshCw, Calendar, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const RecentProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const records = await pb.collection('recentProjects').getFullList({
        sort: '-date,-created',
        $autoCancel: false
      });
      setProjects(records);
    } catch (err) {
      console.error('Error fetching recent projects:', err);
      setError('Failed to load recent projects. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();

    const setupSubscription = async () => {
      try {
        await pb.collection('recentProjects').subscribe('*', function (e) {
          if (e.action === 'create') {
            setProjects((prev) => {
              const newList = [e.record, ...prev];
              return newList.sort((a, b) => {
                const dateA = new Date(a.date || a.created);
                const dateB = new Date(b.date || b.created);
                return dateB - dateA;
              });
            });
          } else if (e.action === 'update') {
            setProjects((prev) => prev.map((item) => (item.id === e.record.id ? e.record : item)));
          } else if (e.action === 'delete') {
            setProjects((prev) => prev.filter((item) => item.id !== e.record.id));
          }
        });
      } catch (err) {
        console.error('Subscription error:', err);
      }
    };

    setupSubscription();

    return () => {
      pb.collection('recentProjects').unsubscribe('*').catch(console.error);
    };
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Recent Projects - PrimeScape Paving</title>
        <meta name="description" content="View our latest successful paving and landscaping projects." />
      </Helmet>

      <Header />

      <main className="flex-grow pt-32 pb-24">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">Recent Projects</h1>
            <p className="text-lg text-muted-foreground">
              A showcase of our most recent transformations. See how we deliver excellence across every property.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton-card h-[450px]">
                  <Skeleton className="h-56 w-full rounded-none" />
                  <div className="p-6 flex flex-col flex-grow">
                    <Skeleton className="h-6 w-3/4 mb-4" />
                    <Skeleton className="h-4 w-1/3 mb-4" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-5/6 mt-auto" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="error-state max-w-2xl mx-auto">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button onClick={fetchProjects} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          ) : projects.length === 0 ? (
            <div className="empty-state max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <History className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No Projects Found</h3>
              <p className="text-muted-foreground">Check back soon for our latest updates.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border group hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <Link to={`/recent-projects/${project.id}`} className="relative h-64 bg-muted block overflow-hidden">
                    {project.image ? (
                      <img 
                        src={pb.files.getUrl(project, project.image)} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/30 group-hover:scale-105 transition-transform duration-500">
                        <History className="w-16 h-16" />
                      </div>
                    )}
                  </Link>

                  <div className="p-8 flex flex-col flex-grow">
                    <Link to={`/recent-projects/${project.id}`}>
                      <h3 className="text-2xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    
                    {project.date && (
                      <div className="flex items-center text-sm font-medium text-muted-foreground mb-4 bg-muted/50 w-fit px-3 py-1 rounded-full">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {new Date(project.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </div>
                    )}
                    
                    <p className="text-muted-foreground line-clamp-3 mb-6 flex-grow leading-relaxed">
                      {project.description}
                    </p>

                    <Link 
                      to={`/recent-projects/${project.id}`}
                      className="inline-flex items-center font-semibold text-primary hover:text-primary/80 transition-colors mt-auto"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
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

export default RecentProjectsPage;