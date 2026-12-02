import React, { useState, useEffect, useRef } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Upload, Loader2, CheckCircle, AlertCircle, Trash2, Play } from 'lucide-react';

const VideoUploadCard = ({ pageName, title }) => {
  const [record, setRecord] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchRecord();
  }, []);

  const fetchRecord = async () => {
    try {
      const rec = await pb.collection('videos').getFirstListItem(`heroPage="${pageName}"`, { $autoCancel: false });
      setRecord(rec);
      if (rec.videoFile) {
        setVideoUrl(pb.files.getUrl(rec, rec.videoFile));
      }
    } catch (err) {
      // No record found
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append('videoFile', file);
    formData.append('heroPage', pageName);
    formData.append('title', `${title} Video`);

    try {
      let updated;
      if (record) {
        updated = await pb.collection('videos').update(record.id, formData, { $autoCancel: false });
      } else {
        updated = await pb.collection('videos').create(formData, { $autoCancel: false});
      }
      setRecord(updated);
      if (updated.videoFile) {
        setVideoUrl(pb.files.getUrl(updated, updated.videoFile));
      }
      setStatus({ type: 'success', msg: 'Video uploaded successfully!' });
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      console.error('Upload error:', error);
      setStatus({ type: 'error', msg: 'Failed to upload video.' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!record) return;
    if (!window.confirm('Are you sure you want to delete this video?')) return;

    setIsUploading(true);
    try {
      await pb.collection('videos').delete(record.id, { $autoCancel: false });
      setRecord(null);
      setVideoUrl(null);
      setStatus({ type: 'success', msg: 'Video deleted successfully.' });
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      console.error('Delete error:', error);
      setStatus({ type: 'error', msg: 'Failed to delete video.' });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="admin-card flex flex-col h-full">
      <div className="mb-4">
        <h3 className="font-bold text-lg text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">Identifier: {pageName}</p>
      </div>

      {status && (
        <div className={`mb-4 p-3 rounded-lg text-sm flex items-center ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {status.type === 'success' ? <CheckCircle size={16} className="mr-2" /> : <AlertCircle size={16} className="mr-2" />}
          {status.msg}
        </div>
      )}

      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4 border border-gray-200 group">
        {videoUrl ? (
          <video src={videoUrl} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
            <Play size={48} className="mb-2 opacity-50" />
            <span className="text-sm font-medium">No Video</span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors flex items-center"
          >
            <Upload size={16} className="mr-2" /> {videoUrl ? 'Replace' : 'Upload'}
          </button>
        </div>
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="video/mp4, video/webm, video/quicktime"
          className="hidden"
        />
      </div>

      <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
        <button 
          onClick={handleDelete}
          disabled={!record || isUploading}
          className="text-red-500 hover:text-red-700 disabled:opacity-30 p-2 rounded-lg hover:bg-red-50 transition-colors"
          title="Delete Video"
        >
          <Trash2 size={18} />
        </button>
        
        {isUploading && <Loader2 size={20} className="animate-spin text-cyan-600" />}
      </div>
    </div>
  );
};

const VideoUploadManagement = () => {
  const sections = [
    { id: 'home', title: 'Home Page Video' },
    { id: 'services', title: 'Services Page Video' },
    { id: 'about', title: 'About Page Video' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sections.map((section) => (
        <VideoUploadCard 
          key={section.id}
          pageName={section.id}
          title={section.title}
        />
      ))}
    </div>
  );
};

export default VideoUploadManagement;