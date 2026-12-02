import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Upload, Trash2, ArrowUp, ArrowDown, Save } from 'lucide-react';

const GalleryManagementPage = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setIsLoading(true);
    try {
      console.log('[GalleryManagement] Fetching gallery images...');
      const records = await pb.collection('gallery').getFullList({ sort: 'order,-created', $autoCancel: false });
      console.log('[GalleryManagement] Fetched images:', records);
      setImages(records);
    } catch (error) {
      console.error('[GalleryManagement] Error fetching gallery:', error);
      showNotification('error', 'Failed to load gallery images.');
    } finally {
      setIsLoading(false);
    }
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleBulkUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setIsUploading(true);
    console.log(`[GalleryManagement] Starting bulk upload of ${files.length} images...`);
    let successCount = 0;
    let currentOrder = images.length > 0 ? Math.max(...images.map(i => i.order || 0)) + 1 : 1;

    for (const file of files) {
      try {
        console.log(`[GalleryManagement] Uploading file: ${file.name}`);
        const data = new FormData();
        data.append('image', file);
        data.append('title', file.name.split('.')[0]);
        data.append('order', currentOrder++);
        
        const record = await pb.collection('gallery').create(data, { $autoCancel: false });
        console.log(`[GalleryManagement] Upload successful for ${file.name}:`, record);
        successCount++;
      } catch (error) {
        console.error(`[GalleryManagement] Upload error for ${file.name}:`, error);
      }
    }

    setIsUploading(false);
    showNotification('success', `Successfully uploaded ${successCount} of ${files.length} images.`);
    fetchImages();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this image from gallery?')) {
      try {
        console.log(`[GalleryManagement] Deleting image ID: ${id}`);
        await pb.collection('gallery').delete(id, { $autoCancel: false });
        setImages(images.filter(img => img.id !== id));
        showNotification('success', 'Image deleted.');
      } catch (error) {
        console.error('[GalleryManagement] Delete error:', error);
        showNotification('error', 'Failed to delete image.');
      }
    }
  };

  const handleUpdateDetails = async (id, field, value) => {
    try {
      await pb.collection('gallery').update(id, { [field]: value }, { $autoCancel: false });
      setImages(images.map(img => img.id === id ? { ...img, [field]: value } : img));
    } catch (error) {
      console.error('[GalleryManagement] Update error:', error);
    }
  };

  const moveImage = async (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === images.length - 1)) return;
    
    const newImages = [...images];
    const temp = newImages[index];
    newImages[index] = newImages[index + direction];
    newImages[index + direction] = temp;
    
    // Update order values
    newImages.forEach((img, i) => {
      img.order = i + 1;
    });
    
    setImages(newImages);
    
    // Save to DB
    try {
      await Promise.all([
        pb.collection('gallery').update(newImages[index].id, { order: newImages[index].order }, { $autoCancel: false }),
        pb.collection('gallery').update(newImages[index + direction].id, { order: newImages[index + direction].order }, { $autoCancel: false })
      ]);
    } catch (error) {
      console.error('[GalleryManagement] Reorder error:', error);
      showNotification('error', 'Failed to save new order.');
    }
  };

  return (
    <AdminLayout title="Gallery Management">
      <div className="admin-card mb-8 border-2 border-dashed border-cyan-500 bg-cyan-50">
        <div className="text-center py-8">
          <Upload size={48} className="mx-auto text-cyan-500 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">Bulk Upload Images</h3>
          <p className="text-gray-500 mb-4">Drag and drop or click to select multiple files (JPG, PNG)</p>
          <div className="relative inline-block">
            <button disabled={isUploading} className="btn-admin-gradient px-6 py-2 disabled:opacity-50">
              {isUploading ? 'Uploading...' : 'Select Files'}
            </button>
            <input 
              type="file" 
              multiple 
              accept="image/jpeg, image/png, image/webp" 
              onChange={handleBulkUpload}
              disabled={isUploading}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" 
            />
          </div>
        </div>
      </div>

      {notification && (
        <div className={`p-4 mb-6 rounded-lg ${notification.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {notification.message}
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading gallery...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <div key={img.id} className="admin-card p-3 flex flex-col">
              <div className="h-48 rounded-lg overflow-hidden mb-3 relative group">
                <img src={pb.files.getUrl(img, img.image)} alt={img.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button onClick={() => moveImage(index, -1)} disabled={index === 0} className="p-2 bg-white rounded-full text-gray-800 hover:text-cyan-500 disabled:opacity-50"><ArrowUp size={16} /></button>
                  <button onClick={() => moveImage(index, 1)} disabled={index === images.length - 1} className="p-2 bg-white rounded-full text-gray-800 hover:text-cyan-500 disabled:opacity-50"><ArrowDown size={16} /></button>
                  <button onClick={() => handleDelete(img.id)} className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600"><Trash2 size={16} /></button>
                </div>
              </div>
              <input 
                type="text" 
                value={img.title || ''} 
                onChange={(e) => handleUpdateDetails(img.id, 'title', e.target.value)}
                placeholder="Image Title"
                className="w-full text-sm font-medium border-b border-transparent hover:border-gray-200 focus:border-cyan-500 outline-none py-1 mb-1 bg-transparent"
              />
              <input 
                type="text" 
                value={img.description || ''} 
                onChange={(e) => handleUpdateDetails(img.id, 'description', e.target.value)}
                placeholder="Description (optional)"
                className="w-full text-xs text-gray-500 border-b border-transparent hover:border-gray-200 focus:border-cyan-500 outline-none py-1 bg-transparent"
              />
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default GalleryManagementPage;