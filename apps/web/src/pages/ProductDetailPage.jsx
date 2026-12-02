import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, Tag, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProduct = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const record = await pb.collection('products').getOne(id, { $autoCancel: false });
      setProduct(record);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError('Failed to load the product details.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen flex flex-col">
      <Helmet>
        <title>{product ? `${product.productName} - PrimeScape Paving` : 'Product Details'}</title>
      </Helmet>

      <Header />

      <main className="flex-grow pt-24 pb-20 bg-background">
        {isLoading ? (
          <div className="container max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Skeleton className="w-full aspect-square rounded-2xl" />
              <div className="space-y-6 pt-8">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-8 w-1/4" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="container max-w-6xl mx-auto px-4 pt-20">
            <button onClick={() => navigate('/products')} className="back-btn">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
            </button>
            <div className="error-state">
              <AlertCircle className="w-12 h-12 text-destructive mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
              <p className="text-muted-foreground mb-6 max-w-md">{error}</p>
              <Button onClick={fetchProduct} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> Try Again
              </Button>
            </div>
          </div>
        ) : product ? (
          <div className="container max-w-6xl mx-auto px-4">
            <button onClick={() => navigate('/products')} className="back-btn mt-8">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-muted rounded-3xl overflow-hidden border border-border aspect-square flex items-center justify-center relative">
                {product.image ? (
                  <img 
                    src={pb.files.getUrl(product, product.image)} 
                    alt={product.productName} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Package className="w-32 h-32 text-muted-foreground/30" />
                )}
                {product.stockQuantity !== null && product.stockQuantity !== undefined && (
                  <div className={`absolute top-6 right-6 z-10 text-sm font-bold px-4 py-2 rounded-full border shadow-sm ${product.stockQuantity > 10 ? 'bg-green-100 text-green-800 border-green-200' : product.stockQuantity > 0 ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
                    {product.stockQuantity > 0 ? `${product.stockQuantity} In Stock` : 'Out of Stock'}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center">
                {product.category && (
                  <div className="flex items-center text-primary font-semibold mb-4">
                    <Tag className="w-5 h-5 mr-2" />
                    {product.category}
                  </div>
                )}
                
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                  {product.productName}
                </h1>
                
                <div className="text-3xl font-bold text-foreground mb-8">
                  {product.price ? `$${product.price.toFixed(2)}` : 'Price on Request'}
                </div>
                
                <div className="prose prose-lg text-muted-foreground mb-10">
                  {product.description?.split('\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-4">{paragraph}</p>
                  ))}
                </div>

                {product.features && Array.isArray(product.features) && product.features.length > 0 && (
                  <div className="mb-10">
                    <h3 className="text-xl font-bold text-foreground mb-4">Product Features</h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Link 
                  to={`/hire-us?product=${encodeURIComponent(product.productName)}`}
                  className="w-full py-4 bg-primary text-primary-foreground text-center font-bold rounded-xl hover:brightness-110 transition-all duration-300 shadow-md active:scale-[0.98] text-lg"
                >
                  Enquire About This Product
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </motion.div>
  );
};

export default ProductDetailPage;