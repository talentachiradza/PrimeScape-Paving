import React, { useState, useEffect, useRef } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { X, Upload, Loader2, Image as ImageIcon } from 'lucide-react';

const ImageUploadModal = ({ isOpen, onClose, onSuccess, pageName, existingSection = null }) => {
  const [formData, setFormData] = useState({
    sectionName: '',
    sectionType: 'hero',
    displayOrder: 0,
    imageAlt: '',
    imageTitle: '',
    isRequired: false
  });
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (existingSection) {
        setFormData({
          sectionName: existingSection.sectionName || '',
          sectionType: existingSection.sectionType || 'hero',
          displayOrder: existingSection.displayOrder || 0,
          imageAlt: existingSection.imageAlt || '',
          imageTitle: existingSection.imageTitle || '',
          isRequired: existingSection.isRequired || false
        });
        if (existingSection.image) {
          setPreviewUrl(pb.files.getUrl(existingSection, existingSection.image));
        } else {
          setPreviewUrl(null);
        }
      } else {
        setFormData({
          sectionName: '',
          sectionType: 'hero',
          displayOrder: 0,
          imageAlt: '',
          imageTitle: '',
          isRequired: false
        });
        setPreviewUrl(null);
      }
      setFile(null);
      setError('');
    }
  }, [isOpen, existingSection]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      if (selected.size > 20971520) {
        setError('File exceeds 20MB limit.');
        return;
      }
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.sectionName.trim()) {
      setError('Section Name is required.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const data = new FormData();
      data.append('pageName', pageName);
      data.append('sectionName', formData.sectionName);
      data.append('sectionType', formData.sectionType);
      data.append('displayOrder', formData.displayOrder);
      data.append('imageAlt', formData.imageAlt);
      data.append('imageTitle', formData.imageTitle);
      data.append('isRequired', formData.isRequired);
      
      if (file) {
        data.append('image', file);
      }

      if (existingSection) {
        await pb.collection('page_sections').update(existingSection.id, data, { $autoCancel: false });
      } else {
        await pb.collection('page_sections').create(data, { $autoCancel: false });
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to save section.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-slate-900">
            {existingSection ? 'Edit Section Image' : 'Add New Section Image'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Name *</label>
                <input 
                  type="text" 
                  name="sectionName" 
                  value={formData.sectionName} 
                  onChange={handleChange} 
                  required
                  placeholder="e.g., hero, service_1"
                  className="admin-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Type *</label>
                <select 
                  name="sectionType" 
                  value={formData.sectionType} 
                  onChange={handleChange}
                  className="admin-input"
                >
                  <option value="hero">Hero</option>
                  <option value="card">Card</option>
                  <option value="detail">Detail</option>
                  <option value="background">Background</option>
                  <option value="testimonial">Testimonial</option>
                  <option value="team">Team</option>
                  <option value="stats">Stats</option>
                  <option value="process">Process</option>
                  <option value="category">Category</option>
                  <option value="featured">Featured</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                <input 
                  type="number" 
                  name="displayOrder" 
                  value={formData.displayOrder} 
                  onChange={handleChange} 
                  className="admin-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image Alt Text</label>
                <input 
                  type="text" 
                  name="imageAlt" 
                  value={formData.imageAlt} 
                  onChange={handleChange} 
                  placeholder="Describe the image for SEO"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image Title</label>
                <input 
                  type="text" 
                  name="imageTitle" 
                  value={formData.imageTitle} 
                  onChange={handleChange} 
                  placeholder="Optional title"
                  className="admin-input"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Image Upload</label>
              <div 
                className="relative aspect-square bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 hover:border-cyan-500 transition-colors flex flex-col items-center justify-center overflow-hidden cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                {previewUrl ? (
                  <>
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-medium flex items-center"><Upload size={18} className="mr-2" /> Replace Image</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-sm text-gray-500 font-medium">Click to upload image</p>
                    <p className="text-xs text-gray-400 mt-1">Max 20MB (JPG, PNG, WEBP)</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg, image/png, image/webp"
                  className="hidden"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end space-x-3">
            <button 
              type="button" 
              onClick={onClose}
              disabled={isSubmitting}
              className="admin-btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="admin-btn-primary"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin mr-2" /> : null}
              {isSubmitting ? 'Saving...' : 'Save Section'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ImageUploadModal;