import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Package, AlertCircle, RefreshCw, Tag, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoHeroSection from '@/components/VideoHeroSection.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const ProductsPage = () => {
  const location = useLocation();
  const { getSectionImage } = usePageSections('products');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await pb.collection('products').getList(1, 200, {
        sort: 'category,-created',
        $autoCancel: false
      });
      setProducts(result.items);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();

    pb.collection('products').subscribe('*', function (e) {
      if (e.action === 'create') {
        setProducts((prev) => {
          const newProducts = [...prev, e.record];
          return newProducts.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
        });
      } else if (e.action === 'update') {
        setProducts((prev) => prev.map((p) => (p.id === e.record.id ? e.record : p)));
      } else if (e.action === 'delete') {
        setProducts((prev) => prev.filter((p) => p.id !== e.record.id));
      }
    });

    return () => {
      pb.collection('products').unsubscribe('*');
    };
  }, []);

  useEffect(() => {
    if (location.hash && !isLoading) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const y = element.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location, isLoading]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const groupedProducts = products.reduce((acc, product) => {
    const cat = product.category || 'Uncategorized';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(product);
    return acc;
  }, {});

  const categories = Object.keys(groupedProducts).sort();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Product Catalogue - PrimeScape Paving</title>
        <meta name="description" content="Premium Paving Materials & Supplies." />
      </Helmet>

      <Header />

      <VideoHeroSection 
        pageName="products"
        title="Product Catalogue"
        subtitle="Premium Paving Materials & Supplies"
        heroImageUrl={getSectionImage('hero', '')}
        heightClass="pt-40 pb-32"
      />

      {!isLoading && !error && categories.length > 0 && (
        <div className="sticky top-[80px] z-40 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex overflow-x-auto hide-scrollbar py-4 gap-3 md:justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => scrollToSection(`category-${cat.replace(/\s+/g, '-').toLowerCase()}`)}
                  className="whitespace-nowrap px-6 py-2 rounded-full border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-colors focus:bg-primary focus:text-primary-foreground focus:border-primary"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-muted/20 pb-24 min-h-[50vh]">
        {isLoading ? (
          <div className="container mx-auto px-4 pt-20">
            <Skeleton className="h-10 w-64 mb-10" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="skeleton-card p-6">
                  <Skeleton className="aspect-square w-full rounded-lg mb-6" />
                  <Skeleton className="h-6 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-8" />
                  <Skeleton className="h-12 w-full rounded-lg mt-auto" />
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="container mx-auto px-4 pt-20">
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchProducts} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          </div>
        ) : categories.length === 0 ? (
          <div className="container mx-auto px-4 pt-20">
            <div className="empty-state">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No Products Available</h3>
              <p className="text-muted-foreground max-w-md">
                We are currently updating our product catalogue. Please check back soon.
              </p>
            </div>
          </div>
        ) : (
          categories.map((category) => (
            <section key={category} id={`category-${category.replace(/\s+/g, '-').toLowerCase()}`} className="pt-20">
              <div className="container mx-auto px-4 max-w-7xl">
                <div className="mb-10 border-b border-border pb-4 flex items-center">
                  <Tag className="w-6 h-6 text-primary mr-3" />
                  <h2 className="text-3xl font-bold text-foreground">{category}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {groupedProducts[category].map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="bg-card rounded-2xl p-6 shadow-sm border border-border card-hover-effect flex flex-col relative group"
                    >
                      {product.stockQuantity !== null && product.stockQuantity !== undefined && (
                        <div className={`absolute top-4 right-4 z-10 text-xs font-bold px-3 py-1 rounded-full border ${product.stockQuantity > 10 ? 'bg-green-100 text-green-800 border-green-200' : product.stockQuantity > 0 ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
                          {product.stockQuantity > 0 ? `${product.stockQuantity} In Stock` : 'Out of Stock'}
                        </div>
                      )}
                      
                      <Link to={`/product/${product.id}`} className="aspect-square bg-muted rounded-xl mb-6 flex items-center justify-center overflow-hidden border border-border relative block">
                        {product.image ? (
                          <img 
                            src={pb.files.getUrl(product, product.image)} 
                            alt={product.productName} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <Package className="w-16 h-16 text-muted-foreground/30 group-hover:scale-110 transition-transform duration-500" />
                        )}
                      </Link>
                      
                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-lg font-bold text-card-foreground mb-2 leading-tight group-hover:text-primary transition-colors">{product.productName}</h3>
                      </Link>
                      
                      {product.description && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                      )}
                      
                      <div className="mt-auto pt-4 border-t border-border flex items-center justify-between mb-6">
                        <span className="text-sm text-muted-foreground font-medium">Price</span>
                        <span className="text-xl font-bold text-foreground">
                          {product.price ? `$${product.price.toFixed(2)}` : 'POA'}
                        </span>
                      </div>
                      
                      <Link
                        to={`/product/${product.id}`}
                        className="w-full py-3 bg-secondary text-secondary-foreground rounded-lg font-bold flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                      >
                        Read More <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          ))
        )}
      </div>

      <Footer />
    </motion.div>
  );
};

export default ProductsPage;