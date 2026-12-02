import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Search, Loader2 } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { usePageSections } from '@/hooks/usePageSections.js';

const GalleryPage = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const { getSectionImage } = usePageSections('gallery');

  useEffect(() => {
    const fetchGallery = async () => {
      setIsLoading(true);
      try {
        const records = await pb.collection('gallery').getList(1, 100, {
          sort: '+order',
          $autoCancel: false
        });
        
        const formattedImages = records.items.map(record => ({
          id: record.id,
          src: pb.files.getUrl(record, record.image),
          title: record.title || 'Gallery Image',
          description: record.description || ''
        }));
        
        setImages(formattedImages);
      } catch (error) {
        console.error('Error fetching gallery images:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const openLightbox = (index) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = (e) => { e.stopPropagation(); setSelectedImage((prev) => (prev + 1) % images.length); };
  const prevImage = (e) => { e.stopPropagation(); setSelectedImage((prev) => (prev - 1 + images.length) % images.length); };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Gallery - PrimeScape Paving</title>
        <meta name="description" content="Showcasing PrimeScape Projects Across Harare." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="gallery"
        title="Our Work Gallery"
        subtitle="Showcasing PrimeScape Projects Across Harare"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      {/* Masonry Grid */}
      <section className="py-16 min-h-screen bg-white">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="animate-spin text-[hsl(180,100%,39%)] mb-4" size={48} />
              <p className="text-gray-500 text-lg">Loading gallery images...</p>
            </div>
          ) : images.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No images found in the gallery.</p>
            </div>
          ) : (
            <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              <AnimatePresence>
                {images.map((img, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={img.id}
                    className="break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden shadow-md border border-gray-200"
                    onClick={() => openLightbox(index)}
                  >
                    <img src={img.src} alt={img.title} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-[hsl(180,100%,39%)]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                      <Search size={40} className="text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
                      <span className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {img.title}
                      </span>
                      {img.description && (
                        <span className="text-white/90 text-sm mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                          {img.description}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-gray-50 text-center border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/hire-us" className="inline-block px-10 py-4 bg-[hsl(180,100%,39%)] text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,201,200,0.4)] transition-all duration-300 text-lg hover:-translate-y-1">
              Hire Us For Your Project
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button className="absolute top-6 right-6 text-white hover:text-[hsl(180,100%,39%)] transition-colors" onClick={closeLightbox}>
              <X size={40} />
            </button>
            <button className="absolute left-4 md:left-10 text-white hover:text-[hsl(180,100%,39%)] transition-colors" onClick={prevImage}>
              <ChevronLeft size={48} />
            </button>
            <div className="relative max-w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
              <img 
                src={images[selectedImage].src} 
                alt={images[selectedImage].title} 
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/20"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4 rounded-b-lg backdrop-blur-sm">
                <h3 className="font-bold text-lg">{images[selectedImage].title}</h3>
                {images[selectedImage].description && <p className="text-sm text-gray-300">{images[selectedImage].description}</p>}
              </div>
            </div>
            <button className="absolute right-4 md:right-10 text-white hover:text-[hsl(180,100%,39%)] transition-colors" onClick={nextImage}>
              <ChevronRight size={48} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GalleryPage;