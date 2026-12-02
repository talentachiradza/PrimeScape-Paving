import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Briefcase, AlertCircle, RefreshCw } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const PortfolioDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProject = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const record = await pb.collection('portfolios').getOne(id, { $autoCancel: false });
      setProject(record);
    } catch (err) {
      console.error('Error fetching project:', err);
      setError('Failed to load the project details.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col">
      <Helmet>
        <title>{project ? `${project.projectTitle} - PrimeScape Paving` : 'Project Details'}</title>
      </Helmet>

      <Header />

      <main className="flex-grow pt-24 pb-20 bg-background">
        {isLoading ? (
          <div className="container max-w-5xl mx-auto px-4">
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
          <div className="container max-w-5xl mx-auto px-4 pt-20">
            <button onClick={() => navigate('/portfolio')} className="back-btn">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Portfolio
            </button>
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchProject} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          </div>
        ) : project ? (
          <article>
            {project.image ? (
              <img 
                src={pb.files.getUrl(project, project.image)} 
                alt={project.projectTitle} 
                className="detail-hero-img"
              />
            ) : (
              <div className="w-full h-[40vh] md:h-[60vh] bg-muted flex items-center justify-center rounded-b-3xl shadow-lg">
                <Briefcase className="w-24 h-24 text-muted-foreground/30" />
              </div>
            )}

            <div className="container max-w-4xl mx-auto px-4 mt-8">
              <button onClick={() => navigate('/portfolio')} className="back-btn">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Portfolio
              </button>

              <div className="mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  {project.projectTitle}
                </h1>
                
                <div className="flex flex-wrap gap-6 text-muted-foreground font-medium border-b border-border pb-6">
                  {project.location && (
                    <div className="flex items-center">
                      <MapPin size={18} className="mr-2 text-primary" />
                      {project.location}
                    </div>
                  )}
                  {project.completionDate && (
                    <div className="flex items-center">
                      <Calendar size={18} className="mr-2 text-primary" />
                      {new Date(project.completionDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </div>
                  )}
                </div>
              </div>

              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed mb-12">
                {project.description?.split('\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4">{paragraph}</p>
                ))}
              </div>

              <div className="bg-muted/30 border border-border rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">Inspired by this project?</h3>
                <p className="text-muted-foreground mb-6">Let's discuss how we can bring a similar vision to life for your property.</p>
                <Link 
                  to={`/hire-us?service=${encodeURIComponent(project.projectTitle)}`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:brightness-110 transition-all duration-300 shadow-md active:scale-[0.98]"
                >
                  Start Your Project
                </Link>
              </div>
            </div>
          </article>
        ) : null}
      </main>

      <Footer />
    </motion.div>
  );
};

export default PortfolioDetailPage;