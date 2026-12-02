import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Save, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';
import VideoUploadForm from '@/components/admin/VideoUploadForm.jsx';
import VideoManagement from '@/components/admin/VideoManagement.jsx';

const PAGES = ['Home', 'About', 'Services', 'Gallery', 'Hire Us', 'Booking', 'Contact', 'FAQ', 'Why Us', 'Products', 'Videos'];

const ContentManagementPage = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [pageData, setPageData] = useState(null);
  const [formData, setFormData] = useState({
    heroHeadline: '',
    heroSubheadline: '',
    heroVideo: '',
    description: '',
    content: ''
  });
  const [heroImageFile, setHeroImageFile] = useState(null);
  const [heroImagePreview, setHeroImagePreview] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState(null);
  const [videoRefreshTrigger, setVideoRefreshTrigger] = useState(0);

  useEffect(() => {
    if (activeTab !== 'Videos') {
      fetchPageData(activeTab);
    }
  }, [activeTab]);

  const fetchPageData = async (pageName) => {
    setIsLoading(true);
    setNotification(null);
    setHeroImageFile(null);
    try {
      console.log(`[ContentManagement] Fetching data for page: ${pageName}`);
      const records = await pb.collection('pages').getList(1, 1, {
        filter: `name="${pageName}"`,
        $autoCancel: false
      });
      
      if (records.items.length > 0) {
        const record = records.items[0];
        console.log(`[ContentManagement] Found existing record:`, record);
        setPageData(record);
        setFormData({
          heroHeadline: record.heroHeadline || '',
          heroSubheadline: record.heroSubheadline || '',
          heroVideo: record.heroVideo || '',
          description: record.description || '',
          content: record.content || ''
        });
        if (record.heroImage) {
          setHeroImagePreview(pb.files.getUrl(record, record.heroImage));
        } else {
          setHeroImagePreview('');
        }
      } else {
        console.log(`[ContentManagement] Creating new record for page: ${pageName}`);
        const newRecord = await pb.collection('pages').create({ name: pageName }, { $autoCancel: false });
        setPageData(newRecord);
        setFormData({ heroHeadline: '', heroSubheadline: '', heroVideo: '', description: '', content: '' });
        setHeroImagePreview('');
      }
    } catch (error) {
      console.error('[ContentManagement] Error fetching page:', error);
      setNotification({ type: 'error', message: 'Failed to load page data.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log(`[ContentManagement] Selected new image: ${file.name}`);
      setHeroImageFile(file);
      setHeroImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!pageData) return;
    setIsSaving(true);
    setNotification(null);
    console.log(`[ContentManagement] Starting save for page: ${activeTab}`);

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });
      
      if (heroImageFile) {
        console.log(`[ContentManagement] Appending new hero image file: ${heroImageFile.name}`);
        data.append('heroImage', heroImageFile);
      }

      const updatedRecord = await pb.collection('pages').update(pageData.id, data, { $autoCancel: false });
      console.log('[ContentManagement] Page updated successfully:', updatedRecord);
      
      setPageData(updatedRecord);
      setNotification({ type: 'success', message: 'Page content saved successfully!' });
      
      // Clear file input state but keep preview
      setHeroImageFile(null);
      if (updatedRecord.heroImage) {
        const newUrl = pb.files.getUrl(updatedRecord, updatedRecord.heroImage);
        console.log('[ContentManagement] New hero image URL:', newUrl);
        setHeroImagePreview(newUrl);
      }
    } catch (error) {
      console.error('[ContentManagement] Error saving page:', error);
      setNotification({ type: 'error', message: 'Failed to save changes.' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setNotification(null), 5000);
    }
  };

  return (
    <AdminLayout title="Content Management">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="flex overflow-x-auto border-b border-gray-200 hide-scrollbar">
          {PAGES.map(page => (
            <button
              key={page}
              onClick={() => setActiveTab(page)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === page 
                  ? 'border-b-2 border-cyan-500 text-cyan-600 bg-gray-50' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Videos' ? (
        <div>
          <VideoUploadForm onUploadSuccess={() => setVideoRefreshTrigger(prev => prev + 1)} />
          <VideoManagement refreshTrigger={videoRefreshTrigger} />
        </div>
      ) : (
        <>
          {notification && (
            <div className={`p-4 mb-6 rounded-lg flex items-center ${notification.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
              {notification.type === 'success' ? <CheckCircle className="mr-2" size={20} /> : <AlertCircle className="mr-2" size={20} />}
              {notification.message}
            </div>
          )}

          <div className="admin-card">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-slate-900">Editing: {activeTab} Page</h2>
              <button 
                onClick={handleSave}
                disabled={isSaving || isLoading}
                className="btn-admin-gradient px-6 py-2 flex items-center disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : <><Save size={18} className="mr-2" /> Save Changes</>}
              </button>
            </div>

            {isLoading ? (
              <div className="py-12 text-center text-gray-500">Loading content...</div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Hero Headline</label>
                      <input 
                        type="text" 
                        name="heroHeadline"
                        value={formData.heroHeadline}
                        onChange={handleInputChange}
                        className="admin-input" 
                        placeholder="e.g., Transform Your Outdoor Space"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Hero Subheadline</label>
                      <textarea 
                        name="heroSubheadline"
                        value={formData.heroSubheadline}
                        onChange={handleInputChange}
                        className="admin-input h-24 resize-none" 
                        placeholder="e.g., Premium paving and landscaping services..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Legacy Hero Video URL (Vimeo/YouTube)</label>
                      <input 
                        type="text" 
                        name="heroVideo"
                        value={formData.heroVideo}
                        onChange={handleInputChange}
                        className="admin-input" 
                        placeholder="https://player.vimeo.com/video/..."
                      />
                      <p className="text-xs text-gray-500 mt-1">Note: Use the 'Videos' tab to upload native background videos.</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hero Background Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors relative group">
                      {heroImagePreview ? (
                        <div className="relative h-48 w-full rounded-lg overflow-hidden">
                          <img src={heroImagePreview} alt="Hero Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white font-medium">Click to change</span>
                          </div>
                        </div>
                      ) : (
                        <div className="py-12 flex flex-col items-center justify-center text-gray-500">
                          <ImageIcon size={40} className="mb-2 text-gray-400" />
                          <p>Click to upload image</p>
                          <p className="text-xs mt-1">JPG, PNG up to 20MB</p>
                        </div>
                      )}
                      <input 
                        type="file" 
                        accept="image/jpeg, image/png, image/webp" 
                        onChange={handleImageChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Description (SEO / Meta)</label>
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="admin-input h-20" 
                    placeholder="Brief description for search engines..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Main Content (HTML/Text)</label>
                  <textarea 
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    className="admin-input h-64 font-mono text-sm" 
                    placeholder="<p>Enter page content here...</p>"
                  />
                  <p className="text-xs text-gray-500 mt-2">Supports basic HTML tags for formatting.</p>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default ContentManagementPage;