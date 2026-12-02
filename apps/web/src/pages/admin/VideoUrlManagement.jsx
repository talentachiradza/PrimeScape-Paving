import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Save, Loader2, CheckCircle, AlertCircle, Youtube } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';

const VideoUrlManagement = () => {
  const [urls, setUrls] = useState({ services: '', about: '' });
  const [records, setRecords] = useState({ services: null, about: null });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    setIsLoading(true);
    try {
      const results = await pb.collection('video_urls').getFullList({ $autoCancel: false });
      const newUrls = { services: '', about: '' };
      const newRecords = { services: null, about: null };
      
      results.forEach(rec => {
        if (rec.page === 'services') {
          newUrls.services = rec.videoUrl;
          newRecords.services = rec;
        }
        if (rec.page === 'about') {
          newUrls.about = rec.videoUrl;
          newRecords.about = rec;
        }
      });
      
      setUrls(newUrls);
      setRecords(newRecords);
    } catch (error) {
      console.error('Error fetching video URLs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (page) => {
    setIsSaving(true);
    setStatus(null);
    try {
      const data = { page, videoUrl: urls[page] };
      let updated;
      
      if (records[page]) {
        updated = await pb.collection('video_urls').update(records[page].id, data, { $autoCancel: false });
      } else {
        updated = await pb.collection('video_urls').create(data, { $autoCancel: false });
      }
      
      setRecords(prev => ({ ...prev, [page]: updated }));
      setStatus({ type: 'success', msg: `${page} video URL saved successfully!` });
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      console.error('Save error:', error);
      setStatus({ type: 'error', msg: `Failed to save ${page} video URL.` });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link to="/admin" className="text-gray-500 hover:text-cyan-600 transition-colors mr-4">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-slate-900">Manage Video URLs</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-gray-600">Add YouTube video URLs to display as background videos in the hero sections of the Services and About pages.</p>
        </div>

        {status && (
          <div className={`mb-6 p-4 rounded-lg flex items-center ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {status.type === 'success' ? <CheckCircle size={20} className="mr-2" /> : <AlertCircle size={20} className="mr-2" />}
            {status.msg}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-cyan-600" size={40} />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Services Page Video */}
            <div className="admin-card">
              <div className="flex items-center mb-4">
                <Youtube className="text-red-600 mr-2" size={24} />
                <h2 className="text-xl font-bold text-slate-900">Services Page Video</h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="text" 
                  value={urls.services}
                  onChange={(e) => setUrls({...urls, services: e.target.value})}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="admin-input flex-grow"
                />
                <button 
                  onClick={() => handleSave('services')}
                  disabled={isSaving}
                  className="admin-btn-primary whitespace-nowrap"
                >
                  {isSaving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
                  Save URL
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Paste full YouTube URL. Leave blank to use the fallback image.</p>
            </div>

            {/* About Page Video */}
            <div className="admin-card">
              <div className="flex items-center mb-4">
                <Youtube className="text-red-600 mr-2" size={24} />
                <h2 className="text-xl font-bold text-slate-900">About Page Video</h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="text" 
                  value={urls.about}
                  onChange={(e) => setUrls({...urls, about: e.target.value})}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="admin-input flex-grow"
                />
                <button 
                  onClick={() => handleSave('about')}
                  disabled={isSaving}
                  className="admin-btn-primary whitespace-nowrap"
                >
                  {isSaving ? <Loader2 size={18} className="animate-spin mr-2" /> : <Save size={18} className="mr-2" />}
                  Save URL
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Paste full YouTube URL. Leave blank to use the fallback image.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default VideoUrlManagement;