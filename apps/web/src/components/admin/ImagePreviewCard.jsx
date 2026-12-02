import React, { useState } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Edit2, Trash2, Image as ImageIcon, Loader2 } from 'lucide-react';

const ImagePreviewCard = ({ section, onEdit, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const imageUrl = section.image ? pb.files.getUrl(section, section.image) : null;

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete the section "${section.sectionName}"?`)) return;
    
    setIsDeleting(true);
    try {
      await pb.collection('page_sections').delete(section.id, { $autoCancel: false });
      onDelete();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete section.');
      setIsDeleting(false);
    }
  };

  return (
    <div className="admin-card flex flex-col h-full p-0 overflow-hidden group">
      <div className="img-preview-container rounded-none border-0 border-b border-gray-200">
        {imageUrl ? (
          <img src={imageUrl} alt={section.imageAlt || section.sectionName} className="img-preview-image" loading="lazy" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 bg-gray-50">
            <ImageIcon size={40} className="mb-2 opacity-30" />
            <span className="text-xs font-medium uppercase tracking-wider">No Image</span>
          </div>
        )}
        
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">
            {section.sectionType}
          </span>
        </div>
        
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
          Order: {section.displayOrder}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-slate-900 mb-1 truncate" title={section.sectionName}>
          {section.sectionName}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2" title={section.imageAlt}>
          {section.imageAlt || 'No alt text provided'}
        </p>

        <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
          <button 
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors disabled:opacity-50"
            title="Delete Section"
          >
            {isDeleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
          </button>
          
          <button 
            onClick={() => onEdit(section)}
            disabled={isDeleting}
            className="text-cyan-600 hover:text-cyan-700 hover:bg-cyan-50 px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center"
          >
            <Edit2 size={16} className="mr-2" /> Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImagePreviewCard;