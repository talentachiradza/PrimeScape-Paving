import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Toaster } from 'sonner';
import ImageUploadCard from '@/components/admin/ImageUploadCard.jsx';

const ProjectImageManagement = () => {
  // We use a composite filter approach by using projectName as a unique identifier for slots
  const recentSlots = [
    { id: 'recent_1', title: 'Recent Project 1' },
    { id: 'recent_2', title: 'Recent Project 2' },
    { id: 'recent_3', title: 'Recent Project 3' }
  ];

  const portfolioSlots = [
    { id: 'portfolio_1', title: 'Portfolio Project 1' },
    { id: 'portfolio_2', title: 'Portfolio Project 2' },
    { id: 'portfolio_3', title: 'Portfolio Project 3' },
    { id: 'portfolio_4', title: 'Portfolio Project 4' },
    { id: 'portfolio_5', title: 'Portfolio Project 5' },
    { id: 'portfolio_6', title: 'Portfolio Project 6' }
  ];

  const extraFields = [
    { name: 'title', label: 'Project Title', placeholder: 'e.g. Interlocking Driveway' },
    { name: 'description', label: 'Description / Location', placeholder: 'e.g. Borrowdale, Harare', type: 'textarea' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Toaster position="top-right" richColors />
      
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link to="/admin" className="text-gray-500 hover:text-[hsl(180,100%,39%)] transition-colors mr-4 bg-gray-50 p-2 rounded-full hover:bg-[hsl(180,100%,39%)]/10">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Manage Project Images</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <section className="mb-16">
          <div className="mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Recent Projects (Home Page)</h2>
            <p className="text-gray-500 mt-1">These 3 projects appear on the homepage under the 'Recent Projects' section.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentSlots.map((slot) => (
              <ImageUploadCard 
                key={slot.id}
                collectionName="project_images"
                filterKey="projectName"
                filterValue={slot.id}
                title={slot.title}
                extraFields={extraFields}
                additionalData={{ projectType: 'recent' }}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Portfolio Projects (Portfolio Page)</h2>
            <p className="text-gray-500 mt-1">These 6 projects appear on the dedicated portfolio page to showcase your full range of work.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioSlots.map((slot) => (
              <ImageUploadCard 
                key={slot.id}
                collectionName="project_images"
                filterKey="projectName"
                filterValue={slot.id}
                title={slot.title}
                extraFields={extraFields}
                additionalData={{ projectType: 'portfolio' }}
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};

export default ProjectImageManagement;