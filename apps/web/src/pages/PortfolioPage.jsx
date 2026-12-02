import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, AlertCircle, RefreshCw, Briefcase } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const PortfolioPage = () => {
  const { getSectionImage } = usePageSections('portfolio');
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await pb.collection('portfolios').getList(1, 100, {
        sort: '-completionDate',
        $autoCancel: false
      });
      setProjects(result.items);
    } catch (err) {
      console.error('Error fetching portfolios:', err);
      setError('Failed to load portfolio projects. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();

    // Subscribe to real-time updates so new projects appear without refresh
    pb.collection('portfolios').subscribe('*', function (e) {
      if (e.action === 'create') {
        setProjects((prev) => [e.record, ...prev].sort((a, b) => new Date(b.completionDate || 0) - new Date(a.completionDate || 0)));
      } else if (e.action === 'update') {
        setProjects((prev) => prev.map((p) => (p.id === e.record.id ? e.record : p)));
      } else if (e.action === 'delete') {
        setProjects((prev) => prev.filter((p) => p.id !== e.record.id));
      }
    });

    return () => {
      pb.collection('portfolios').unsubscribe('*');
    };
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Completed Projects - PrimeScape Paving</title>
        <meta name="description" content="Real Work From Real Clients Across Harare." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="portfolio"
        title="Completed Projects"
        subtitle="Real Work From Real Clients Across Harare"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      {/* Projects Grid */}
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
              <Button onClick={fetchProjects} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          ) : projects.length === 0 ? (
            <div className="empty-state">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No Projects Yet</h3>
              <p className="text-muted-foreground max-w-md">
                We are currently updating our portfolio. Check back soon to see our latest completed projects.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((project, idx) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg card-hover-effect border border-border flex flex-col group"
                >
                  <Link to={`/portfolio/${project.id}`} className="relative h-64 overflow-hidden bg-muted block">
                    {project.image ? (
                      <img 
                        src={pb.files.getUrl(project, project.image)} 
                        alt={project.projectTitle} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        loading="lazy" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted group-hover:scale-105 transition-transform duration-500">
                        <Briefcase className="w-12 h-12 text-muted-foreground/30" />
                      </div>
                    )}
                  </Link>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <Link to={`/portfolio/${project.id}`}>
                      <h3 className="text-2xl font-bold text-card-foreground mb-3 leading-tight group-hover:text-primary transition-colors">{project.projectTitle}</h3>
                    </Link>
                    
                    <div className="flex flex-col gap-2 mb-4">
                      {project.location && (
                        <div className="flex items-center text-muted-foreground text-sm font-medium">
                          <MapPin size={16} className="mr-2 text-primary" />
                          {project.location}
                        </div>
                      )}
                      {project.completionDate && (
                        <div className="flex items-center text-muted-foreground text-sm font-medium">
                          <Calendar size={16} className="mr-2 text-primary" />
                          {new Date(project.completionDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </div>
                      )}
                    </div>
                    
                    <p className="text-muted-foreground mb-8 flex-grow leading-relaxed line-clamp-3">
                      {project.description || 'A beautifully executed project by PrimeScape Paving.'}
                    </p>

                    <Link 
                      to={`/portfolio/${project.id}`}
                      className="block w-full text-center py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors duration-300 mt-auto"
                    >
                      View Project Details
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-muted/50 text-center border-t border-border">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-8 tracking-tight"
          >
            Impressed By Our Work?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/hire-us" className="inline-flex items-center justify-center px-10 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:brightness-110 hover:shadow-lg transition-all duration-300 text-lg active:scale-[0.98]">
              Submit Your Project
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default PortfolioPage;