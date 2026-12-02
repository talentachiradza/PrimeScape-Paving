import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ImageUploadCard from '@/components/admin/ImageUploadCard.jsx';

const ProductCategoryImageManagement = () => {
  const categories = [
    { id: 'Holland', title: 'Holland Pavers' },
    { id: 'Interlocking', title: 'Interlocking Pavers' },
    { id: 'Brick', title: 'Brick & Concrete' },
    { id: 'Arrow', title: '3D Arrow' },
    { id: 'Diamond', title: '3D Diamond' },
    { id: 'Tri-Hex', title: 'Tri-Hex & Cobble' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link to="/admin" className="text-gray-500 hover:text-cyan-600 transition-colors mr-4">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-slate-900">Manage Product Category Images</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <p className="text-gray-600">Manage the thumbnail images for product categories on the Products page. Recommended aspect ratio: 1:1 (Square).</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <ImageUploadCard 
              key={cat.id}
              collectionName="product_category_images"
              filterKey="category"
              filterValue={cat.id}
              title={cat.title}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default ProductCategoryImageManagement;