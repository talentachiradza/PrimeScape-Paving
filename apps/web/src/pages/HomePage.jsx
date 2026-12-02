import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, AlertCircle, RefreshCw, Lightbulb, History } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import ExpertiseCard from '@/components/ExpertiseCard.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';
import pb from '@/lib/pocketbaseClient.js';
import { Skeleton } from '@/components/ui/skeleton.jsx';
import { Button } from '@/components/ui/button.jsx';

const HomePage = () => {
  const { getSectionImage } = usePageSections('home');
  
  // States for Dynamic Sections
  const [expertiseItems, setExpertiseItems] = useState([]);
  const [loadingExpertise, setLoadingExpertise] = useState(true);
  const [errorExpertise, setErrorExpertise] = useState(null);

  const [projectItems, setProjectItems] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [errorProjects, setErrorProjects] = useState(null);

  const fetchExpertise = async () => {
    setLoadingExpertise(true);
    setErrorExpertise(null);
    try {
      const res = await pb.collection('expertise').getList(1, 4, { sort: '-updated', $autoCancel: false });
      setExpertiseItems(res.items);
    } catch (e) {
      setErrorExpertise('Failed to load expertise items.');
    } finally {
      setLoadingExpertise(false);
    }
  };

  const fetchProjects = async () => {
    setLoadingProjects(true);
    setErrorProjects(null);
    try {
      const res = await pb.collection('recentProjects').getList(1, 4, { sort: '-date', $autoCancel: false });
      setProjectItems(res.items);
    } catch (e) {
      setErrorProjects('Failed to load recent projects.');
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    fetchExpertise();
    fetchProjects();

    const setupSubscriptions = async () => {
      try {
        await pb.collection('expertise').subscribe('*', () => {
          fetchExpertise();
        });
        await pb.collection('recentProjects').subscribe('*', () => {
          fetchProjects();
        });
      } catch (err) {
        console.error('Subscription error:', err);
      }
    };

    setupSubscriptions();

    return () => {
      pb.collection('expertise').unsubscribe('*').catch(console.error);
      pb.collection('recentProjects').unsubscribe('*').catch(console.error);
    };
  }, []);

  const services = [
    { title: 'Driveway Paving', desc: 'Premium Holland & Interlocking pavers.', img: getSectionImage('service_driveway', ''), link: '/services#driveway' },
    { title: 'Brick & Concrete', desc: 'Durable structural paving solutions.', img: getSectionImage('service_brick', ''), link: '/services#brick' },
    { title: '3D Paving Designs', desc: 'Stunning visual patterns & artistry.', img: getSectionImage('service_3d', ''), link: '/services#3d' },
    { title: 'Garden & Landscape', desc: 'Complete outdoor transformations.', img: getSectionImage('service_garden', ''), link: '/services#garden' },
    { title: 'Paving Repairs', desc: 'Restore surfaces to like-new condition.', img: getSectionImage('service_repairs', ''), link: '/services#repairs' },
    { title: 'Yard Maintenance', desc: 'Keep your spaces pristine year-round.', img: getSectionImage('service_yard', ''), link: '/services#yard' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>PrimeScape Paving & Landscaping - Harare's Premier Specialists</title>
        <meta name="description" content="We transform driveways, patios, gardens and commercial spaces into beautiful, durable outdoor environments." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="home"
        title="Harare's Premier Paving & Landscaping Specialists"
        subtitle="We transform driveways, patios, gardens and commercial spaces into beautiful, durable outdoor environments."
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="h-screen"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <Link to="/services" className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 text-lg hover:-translate-y-0.5 text-center">
            Explore Our Services
          </Link>
          <Link to="/hire-us" className="px-8 py-4 bg-gradient-to-r from-[hsl(180,100%,39%)] to-[hsl(180,100%,45%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.8)] transition-all duration-300 text-lg hover:-translate-y-0.5 text-center">
            Hire Us For Your Project
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ChevronDown size={40} className="text-white opacity-70" />
        </motion.div>
      </VideoHeroSection>

      {/* CORE SERVICES GRID */}
      <section className="section-py bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Core Services</h2>
            <div className="w-24 h-1 bg-[hsl(180,100%,39%)] mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative h-80 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer bg-gray-100"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: service.img ? `url(${service.img})` : 'none' }}></div>
                <div className="absolute inset-0 bg-gray-900/60 group-hover:bg-gray-900/80 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-200 mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">{service.desc}</p>
                  <Link to={service.link} className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 px-6 py-2 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full">
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DYNAMIC EXPERTISE SECTION */}
      <section className="section-py bg-muted/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl mb-6 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Specialized Expertise</h2>
              <p className="text-lg text-muted-foreground">
                Decades of applied knowledge to guarantee perfection for your specific paving and landscape requirements.
              </p>
            </div>
            <Link to="/expertise" className="inline-flex items-center font-bold text-primary hover:text-primary/80 transition-colors group">
              View All Expertise <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loadingExpertise ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="skeleton-card p-8 min-h-[300px]">
                  <Skeleton className="h-16 w-16 rounded-2xl mb-6" />
                  <Skeleton className="h-6 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-8" />
                  <Skeleton className="h-6 w-24 mt-auto" />
                </div>
              ))}
            </div>
          ) : errorExpertise ? (
            <div className="error-state max-w-2xl mx-auto">
              <AlertCircle className="w-10 h-10 text-destructive mb-4" />
              <p className="text-muted-foreground mb-4">{errorExpertise}</p>
              <Button onClick={fetchExpertise} variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Retry
              </Button>
            </div>
          ) : expertiseItems.length === 0 ? (
            <div className="empty-state max-w-2xl mx-auto py-12">
              <Lightbulb className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No expertise topics are listed yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {expertiseItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <ExpertiseCard item={item} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DYNAMIC RECENT PROJECTS SECTION */}
      <section className="section-py bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl mb-6 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Recent Projects</h2>
              <p className="text-lg text-muted-foreground">
                A showcase of our latest transformations. See the quality we deliver in every installation.
              </p>
            </div>
            <Link to="/recent-projects" className="inline-flex items-center font-bold text-primary hover:text-primary/80 transition-colors group">
              View All Projects <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loadingProjects ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <div key={i} className="skeleton-card h-[450px]">
                  <Skeleton className="h-64 w-full rounded-none" />
                  <div className="p-8 flex flex-col flex-grow">
                    <Skeleton className="h-6 w-3/4 mb-4" />
                    <Skeleton className="h-4 w-1/3 mb-4" />
                    <Skeleton className="h-4 w-full mb-2" />
                  </div>
                </div>
              ))}
            </div>
          ) : errorProjects ? (
            <div className="error-state max-w-2xl mx-auto">
              <AlertCircle className="w-10 h-10 text-destructive mb-4" />
              <p className="text-muted-foreground mb-4">{errorProjects}</p>
              <Button onClick={fetchProjects} variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Retry
              </Button>
            </div>
          ) : projectItems.length === 0 ? (
            <div className="empty-state max-w-2xl mx-auto py-12">
              <History className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No recent projects to display.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectItems.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HIRE US STRIP */}
      <section className="relative section-py bg-gray-50 bg-cover bg-center bg-fixed" style={{ backgroundImage: getSectionImage('cta_bg', '') ? `url(${getSectionImage('cta_bg', '')})` : 'none' }}>
        <div className="absolute inset-0 bg-white/90"></div>
        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 mb-10"
          >
            Submit your details and get a free quote within 48 hours.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center space-y-4"
          >
            <Link to="/hire-us" className="px-10 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 text-lg hover:-translate-y-0.5">
              Hire Us Today
            </Link>
            <p className="text-gray-500 font-medium">Or call: <a href="tel:+263781065482" className="text-gray-900 hover:text-[hsl(180,100%,39%)] font-bold transition-colors">+263 78 106 5482</a></p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
};

export default HomePage;