import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ImageUploadCard from '@/components/admin/ImageUploadCard.jsx';

const HeroImageManagement = () => {
  const sections = [
    { id: 'home', title: 'Home Page' },
    { id: 'services', title: 'Services Page' },
    { id: 'products', title: 'Products Page' },
    { id: 'about', title: 'About Page' },
    { id: 'gallery', title: 'Gallery Page' },
    { id: 'portfolio', title: 'Portfolio Page' },
    { id: 'booking', title: 'Booking Page' },
    { id: 'contact', title: 'Contact Page' },
    { id: 'faq', title: 'FAQ Page' },
    { id: 'whyUs', title: 'Why Us Page' },
    { id: 'hireUs', title: 'Hire Us Page' },
    { id: 'gardenDesign', title: 'Garden Design Page' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link to="/admin" className="text-gray-500 hover:text-cyan-600 transition-colors mr-4">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-slate-900">Manage Hero Images</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <p className="text-gray-600">Upload and manage the large background images shown at the top of each page. Recommended size: 1920x1080px (Max 20MB).</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <ImageUploadCard 
              key={section.id}
              collectionName="hero_images"
              filterKey="section"
              filterValue={section.id}
              title={section.title}
              subtitle={`Identifier: ${section.id}`}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default HeroImageManagement;