import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, History, Calendar, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const RecentProjectsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjectAndRelated = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Fetch main project
      const record = await pb.collection('recentProjects').getOne(id, { $autoCancel: false });
      setProject(record);

      // Fetch related projects (up to 3)
      const relatedRecords = await pb.collection('recentProjects').getList(1, 3, {
        filter: `id != "${id}"`,
        sort: '-date,-created',
        $autoCancel: false
      });
      setRelatedProjects(relatedRecords.items);
    } catch (err) {
      console.error('Error fetching project:', err);
      setError('Failed to load project details.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectAndRelated();

    const setupSubscription = async () => {
      try {
        await pb.collection('recentProjects').subscribe(id, function (e) {
          if (e.action === 'update') {
            setProject(e.record);
          } else if (e.action === 'delete') {
            navigate('/recent-projects');
          }
        });
      } catch (err) {
        console.error('Subscription error:', err);
      }
    };

    setupSubscription();

    return () => {
      pb.collection('recentProjects').unsubscribe(id).catch(console.error);
    };
  }, [id, navigate]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{project ? `${project.title} - Recent Projects` : 'Project Details'}</title>
      </Helmet>

      <Header />

      <main className="flex-grow pt-24 pb-24">
        {isLoading ? (
          <div className="container max-w-5xl mx-auto px-4">
            <Skeleton className="w-full h-[40vh] md:h-[60vh] rounded-b-3xl mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/4 mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        ) : error ? (
          <div className="container max-w-5xl mx-auto px-4 pt-20">
            <button onClick={() => navigate('/recent-projects')} className="back-btn">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Recent Projects
            </button>
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button onClick={fetchProjectAndRelated} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          </div>
        ) : project ? (
          <article>
            {project.image ? (
              <img 
                src={pb.files.getUrl(project, project.image)} 
                alt={project.title} 
                className="detail-hero-img"
              />
            ) : (
              <div className="w-full h-[40vh] md:h-[60vh] bg-muted flex items-center justify-center rounded-b-3xl shadow-lg">
                <History className="w-24 h-24 text-muted-foreground/30" />
              </div>
            )}

            <div className="container max-w-4xl mx-auto px-4 mt-8">
              <button onClick={() => navigate('/recent-projects')} className="back-btn">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Recent Projects
              </button>

              <div className="mb-10 border-b border-border pb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  {project.title}
                </h1>
                
                {project.date && (
                  <div className="flex items-center text-muted-foreground font-medium text-lg">
                    <Calendar className="w-6 h-6 mr-3 text-primary" />
                    Completed: {new Date(project.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                )}
              </div>

              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap mb-16">
                {project.description || "No further details provided for this project."}
              </div>

              {relatedProjects.length > 0 && (
                <section className="pt-10 border-t border-border">
                  <h3 className="text-2xl font-bold text-foreground mb-8">Other Recent Projects</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedProjects.map((related) => (
                      <Link 
                        key={related.id} 
                        to={`/recent-projects/${related.id}`}
                        className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                      >
                        <div className="relative h-40 bg-muted overflow-hidden">
                          {related.image ? (
                            <img 
                              src={pb.files.getUrl(related, related.image)} 
                              alt={related.title} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                              <History className="w-8 h-8" />
                            </div>
                          )}
                        </div>
                        <div className="p-5 flex flex-col flex-grow">
                          <h4 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">{related.title}</h4>
                          {related.date && (
                            <div className="text-xs text-muted-foreground mb-3 flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {new Date(related.date).toLocaleDateString()}
                            </div>
                          )}
                          <div className="text-primary text-sm font-semibold flex items-center mt-auto pt-2">
                            View Details <ArrowRight className="w-3 h-3 ml-1" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </article>
        ) : null}
      </main>

      <Footer />
    </motion.div>
  );
};

export default RecentProjectsDetailPage;