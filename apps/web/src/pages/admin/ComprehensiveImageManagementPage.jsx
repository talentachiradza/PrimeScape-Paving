import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Image as ImageIcon, Loader2 } from 'lucide-react';
import { usePageSections } from '@/hooks/usePageSections.js';
import ImagePreviewCard from '@/components/admin/ImagePreviewCard.jsx';
import ImageUploadModal from '@/components/admin/ImageUploadModal.jsx';

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'products', label: 'Products' },
  { id: 'whyUs', label: 'Why Us' },
  { id: 'booking', label: 'Booking' },
  { id: 'contact', label: 'Contact' },
  { id: 'faq', label: 'FAQ' },
  { id: 'hireUs', label: 'Hire Us' },
  { id: 'gardenDesign', label: 'Garden Design' }
];

const ComprehensiveImageManagementPage = () => {
  const [activeTab, setActiveTab] = useState('home');
  const { sections, loading, refetch } = usePageSections(activeTab);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState(null);

  const handleAddSection = () => {
    setEditingSection(null);
    setIsModalOpen(true);
  };

  const handleEditSection = (section) => {
    setEditingSection(section);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/admin" className="text-gray-500 hover:text-cyan-600 transition-colors mr-4">
              <ArrowLeft size={20} />
            </Link>
            <div className="flex items-center text-sm text-gray-500">
              <Link to="/admin" className="hover:text-cyan-600">Admin</Link>
              <span className="mx-2">/</span>
              <span className="font-medium text-slate-900">Image Management</span>
            </div>
          </div>
          <button 
            onClick={handleAddSection}
            className="admin-btn-primary py-2 px-4 text-sm"
          >
            <Plus size={16} className="mr-2" /> Add Section
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Comprehensive Image Management</h1>
          <p className="text-gray-600">Manage all images across the website. Select a page below to view and edit its image sections.</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8 overflow-hidden">
          <div className="flex overflow-x-auto hide-scrollbar border-b border-gray-100">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActiveTab(page.id)}
                className={`whitespace-nowrap px-6 py-4 font-medium text-sm transition-colors relative ${
                  activeTab === page.id 
                    ? 'text-cyan-600 bg-cyan-50/50' 
                    : 'text-gray-600 hover:text-slate-900 hover:bg-gray-50'
                }`}
              >
                {page.label}
                {activeTab === page.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="admin-card p-0 h-80 flex flex-col">
                <div className="img-skeleton rounded-none rounded-t-xl h-48"></div>
                <div className="p-5 space-y-3 flex-grow">
                  <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : sections.length === 0 ? (
          <div className="empty-state-dashed" onClick={handleAddSection}>
            <ImageIcon size={48} className="text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No images found for {pages.find(p => p.id === activeTab)?.label}</h3>
            <p className="text-gray-500 mb-6">Click here to add the first image section for this page.</p>
            <button className="admin-btn-primary">
              <Plus size={18} className="mr-2" /> Add Section
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sections.map((section) => (
              <ImagePreviewCard 
                key={section.id} 
                section={section} 
                onEdit={handleEditSection}
                onDelete={refetch}
              />
            ))}
          </div>
        )}
      </main>

      <ImageUploadModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={refetch}
        pageName={activeTab}
        existingSection={editingSection}
      />
    </div>
  );
};

export default ComprehensiveImageManagementPage;