import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { usePageSections } from '@/hooks/usePageSections.js';

const ProductsCataloguePage = () => {
  const location = useLocation();
  const { getSectionImage } = usePageSections('products');

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const y = element.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const categories = [
    {
      id: 'holland',
      name: 'Holland Pavers',
      img: getSectionImage('category_holland', ''),
      products: [
        { name: 'Holland Paver 60mm', code: 'PS010101001', weight: '2.3 Kg', qty: '50/m²' },
        { name: 'Holland Paver Plain 60mm', code: 'PS010101002', weight: '2.3 Kg', qty: '50/m²' },
        { name: 'Holland Paver 60mm', code: 'PS010101003', weight: '2.3 Kg', qty: '50/m²' },
        { name: 'Holland Paver 60mm', code: 'PS010101004', weight: '2.3 Kg', qty: '50/m²' },
      ]
    },
    {
      id: 'interlocking',
      name: 'Interlocking',
      img: getSectionImage('category_interlocking', ''),
      products: [
        { name: 'Interlocking Paver Black & Red 60mm', code: 'PS010102001', weight: '2.3 Kg', qty: '50/m²' },
        { name: 'Interlocking Paver Plain 60mm', code: 'PS010102002', weight: '2.3 Kg', qty: '50/m²' },
        { name: 'Interlocking Paver Black 60mm', code: 'PS010102003', weight: '2.3 Kg', qty: '50/m²' },
        { name: 'Interlocking Paver Black 80mm', code: 'PS010102004', weight: '3.5 Kg', qty: '50/m²' },
      ]
    },
    {
      id: 'brick',
      name: 'Brick & Concrete',
      img: getSectionImage('category_brick', ''),
      products: [
        { name: 'Small Block 400x200x115', code: 'PS010201001', weight: '14 Kg', qty: '50/m²' },
        { name: 'Quarry Brick 3 Holes 225mm', code: 'PS010201002', weight: '3.3 Kg', qty: '40/m²' },
        { name: 'Load Bearing Brick 220mm', code: 'PS010201003', weight: '3.40 Kg', qty: '-' },
        { name: 'Kerbstone Domestic 500x230x70', code: 'PS010201004', weight: '18.75 Kg', qty: '-' },
      ]
    },
    {
      id: 'arrow',
      name: '3D Arrow',
      img: getSectionImage('category_arrow', ''),
      products: [
        { name: '3D Arrow 300x120x50', code: 'PS010301001', weight: '2.0 Kg', qty: '48/m²' },
        { name: '3D Arrow 300x120x50', code: 'PS010301002', weight: '2.0 Kg', qty: '48/m²' },
        { name: '3D Arrow 300x120x50', code: 'PS010301003', weight: '2.0 Kg', qty: '48/m²' },
        { name: '3D Arrow Big 300x100x60', code: 'PS010301004', weight: '3.8 Kg', qty: '27.78/m²' },
      ]
    },
    {
      id: 'diamond',
      name: '3D Diamond',
      img: getSectionImage('category_diamond', ''),
      products: [
        { name: '3D Diamond 230x230x65', code: 'PS010301005', weight: '6.23 Kg', qty: '18.9/m²' },
        { name: '3D Diamond 230x230x65', code: 'PS010301006', weight: '6.35 Kg', qty: '18.9/m²' },
        { name: '3D Diamond Red 230x230x65', code: 'PS010301007', weight: '6.35 Kg', qty: '18.9/m²' },
        { name: 'Scallop Diamond 270x210x60', code: 'PS010301008', weight: '5.5 Kg', qty: '25/m²' },
      ]
    },
    {
      id: 'trihex',
      name: 'Tri-Hex & Cobble',
      img: getSectionImage('category_trihex', ''),
      products: [
        { name: 'Tri-Hex Plain 240x210x40', code: 'PS010301009', weight: '3.35 Kg', qty: '25/m²' },
        { name: 'Tri-Hex Black 240x210x40', code: 'PS010301010', weight: '3.35 Kg', qty: '25/m²' },
        { name: 'Cobble 200 Plain 200x200x50', code: 'PS010301011', weight: '3.8 Kg', qty: '25/m²' },
        { name: 'Cobble 200 Red 200x200x50', code: 'PS010301012', weight: '3.8 Kg', qty: '25/m²' },
      ]
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>Products Catalogue - PrimeScape Paving</title>
        <meta name="description" content="Browse our comprehensive catalogue of paving products." />
      </Helmet>

      <Header />

      {/* Page Banner */}
      <section className="relative pt-40 pb-24 bg-[hsl(220,13%,25%)] bg-hexagon">
        <div className="container mx-auto px-4 text-center text-white relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-4 text-shadow"
          >
            Products Catalogue
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-24 h-1 bg-[hsl(180,100%,50%)] mx-auto"
          ></motion.div>
        </div>
      </section>

      {/* Sticky Tab Bar */}
      <div className="sticky top-[80px] z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto hide-scrollbar py-4 gap-4 md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToSection(cat.id)}
                className="whitespace-nowrap px-6 py-2 rounded-full border border-[hsl(220,13%,25%)] text-[hsl(220,13%,25%)] font-bold hover:bg-[hsl(220,13%,25%)] hover:text-white transition-colors"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Sections */}
      <div className="bg-gray-50 pb-24">
        {categories.map((category) => (
          <section key={category.id} id={category.id} className="pt-16">
            <div className="container mx-auto px-4">
              {/* Section Banner */}
              <div className="relative h-48 rounded-2xl overflow-hidden mb-12 shadow-lg bg-[hsl(220,13%,25%)]">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: category.img ? `url(${category.img})` : 'none' }}></div>
                <div className="absolute inset-0 bg-[hsl(220,13%,25%)]/60"></div>
                <div className="absolute inset-0 flex items-center px-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white text-shadow">{category.name}</h2>
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.products.map((product, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="bg-white rounded-xl p-6 shadow-md border border-transparent hover:border-[hsl(180,100%,50%)] hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(0,201,200,0.2)] transition-all duration-300 group flex flex-col"
                  >
                    <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                      <span className="text-gray-300 font-bold text-xl rotate-[-45deg] select-none">{product.code}</span>
                      <div className="absolute inset-0 bg-[hsl(180,100%,50%)]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <h3 className="text-lg font-bold text-[hsl(220,13%,25%)] mb-2 leading-tight">{product.name}</h3>
                    <div className="space-y-2 mb-6 flex-grow">
                      <p className="text-sm text-gray-500 flex justify-between border-b border-gray-100 pb-1">
                        <span>Code:</span> <span className="font-mono text-[hsl(220,13%,25%)]">{product.code}</span>
                      </p>
                      <p className="text-sm text-gray-500 flex justify-between border-b border-gray-100 pb-1">
                        <span>Weight:</span> <span className="font-medium text-[hsl(220,13%,25%)]">{product.weight}</span>
                      </p>
                      <p className="text-sm text-gray-500 flex justify-between border-b border-gray-100 pb-1">
                        <span>QTY/m²:</span> <span className="font-medium text-[hsl(220,13%,25%)]">{product.qty}</span>
                      </p>
                    </div>
                    <Link
                      to={`/hire-us?product=${encodeURIComponent(product.name)}`}
                      className="w-full py-3 bg-transparent border-2 border-[hsl(220,13%,25%)] text-[hsl(220,13%,25%)] rounded-lg font-bold text-center opacity-0 group-hover:opacity-100 group-hover:bg-[hsl(220,13%,25%)] group-hover:text-white transition-all duration-300 glow-cyan-hover"
                    >
                      Enquire
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </motion.div>
  );
};

export default ProductsCataloguePage;