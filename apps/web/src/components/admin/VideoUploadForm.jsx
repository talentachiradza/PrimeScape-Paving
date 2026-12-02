import React, { useState, useRef } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react';

const VideoUploadForm = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [fallbackImage, setFallbackImage] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [heroPage, setHeroPage] = useState('');
  
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notification, setNotification] = useState(null);

  const videoInputRef = useRef(null);
  const imageInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.size <= 104857600) { // 100MB
      setFile(selected);
      if (!title) setTitle(selected.name.split('.')[0]);
    } else if (selected) {
      showNotification('error', 'File exceeds 100MB limit.');
      if (videoInputRef.current) videoInputRef.current.value = '';
    }
  };

  const handleImageChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.size <= 20971520) { // 20MB
      setFallbackImage(selected);
    } else if (selected) {
      showNotification('error', 'Image exceeds 20MB limit.');
      if (imageInputRef.current) imageInputRef.current.value = '';
    }
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const resetForm = () => {
    setFile(null);
    setFallbackImage(null);
    setTitle('');
    setDescription('');
    setHeroPage('');
    setProgress(0);
    if (videoInputRef.current) videoInputRef.current.value = '';
    if (imageInputRef.current) imageInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !title) {
      showNotification('error', 'Video file and title are required.');
      return;
    }

    setIsUploading(true);
    setProgress(10); // Start progress

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('videoFile', file);
      if (fallbackImage) formData.append('fallbackImage', fallbackImage);
      if (heroPage) formData.append('heroPage', heroPage);
      
      // Add uploadedBy if user is logged in
      if (pb.authStore.model?.email) {
        formData.append('uploadedBy', pb.authStore.model.email);
      }

      // Simulate progress since PB SDK doesn't natively expose upload progress easily
      const progressInterval = setInterval(() => {
        setProgress(prev => (prev < 90 ? prev + 10 : prev));
      }, 500);

      await pb.collection('videos').create(formData, { $autoCancel: false });
      
      clearInterval(progressInterval);
      setProgress(100);
      
      showNotification('success', 'Video uploaded successfully!');
      setTimeout(() => {
        resetForm();
        setIsUploading(false);
        if (onUploadSuccess) onUploadSuccess();
      }, 1000);

    } catch (error) {
      console.error('Upload error:', error);
      showNotification('error', error.message || 'Failed to upload video.');
      setIsUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="admin-card mb-8 border-t-4 border-cyan-500">
      <h3 className="text-xl font-bold text-slate-900 mb-6">Upload New Video</h3>
      
      {notification && (
        <div className={`p-4 mb-6 rounded-lg flex items-center ${notification.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
          {notification.type === 'success' ? <CheckCircle className="mr-2" size={20} /> : <AlertCircle className="mr-2" size={20} />}
          {notification.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Video Title *</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                className="admin-input" 
                placeholder="e.g., Homepage Hero Video"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                className="admin-input h-24" 
                placeholder="Brief description of the video content..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Set as Hero Background For:</label>
              <select 
                value={heroPage} 
                onChange={(e) => setHeroPage(e.target.value)} 
                className="admin-input"
              >
                <option value="">-- Do not set as hero --</option>
                <option value="home">Home Page</option>
                <option value="about">About Page</option>
                <option value="services">Services Page</option>
                <option value="gallery">Gallery Page</option>
                <option value="hireUs">Hire Us Page</option>
                <option value="booking">Booking Page</option>
                <option value="contact">Contact Page</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Video File (MP4, WebM, MOV) *</label>
              <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${file ? 'border-cyan-500 bg-cyan-50' : 'border-gray-300 hover:bg-gray-50'}`}>
                <input 
                  ref={videoInputRef}
                  id="video-upload"
                  type="file" 
                  accept="video/mp4,video/webm,video/quicktime,video/x-msvideo" 
                  onChange={handleFileChange}
                  className="hidden" 
                />
                {file ? (
                  <div className="flex flex-col items-center">
                    <CheckCircle className="text-cyan-500 mb-2" size={32} />
                    <p className="font-medium text-gray-800 truncate max-w-full px-4">{file.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                    <button type="button" onClick={() => { setFile(null); if(videoInputRef.current) videoInputRef.current.value = ''; }} className="mt-3 text-sm text-red-500 hover:underline">Remove</button>
                  </div>
                ) : (
                  <label htmlFor="video-upload" className="cursor-pointer flex flex-col items-center">
                    <Upload className="text-gray-400 mb-2" size={32} />
                    <p className="text-gray-600 font-medium">Click to select video</p>
                    <p className="text-xs text-gray-400 mt-1">Max size: 100MB</p>
                  </label>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fallback Image (Optional)</label>
              <div className={`border-2 border-dashed rounded-xl p-4 text-center transition-colors ${fallbackImage ? 'border-cyan-500 bg-cyan-50' : 'border-gray-300 hover:bg-gray-50'}`}>
                <input 
                  ref={imageInputRef}
                  id="image-upload"
                  type="file" 
                  accept="image/jpeg,image/png,image/webp" 
                  onChange={handleImageChange}
                  className="hidden" 
                />
                {fallbackImage ? (
                  <div className="flex flex-col items-center">
                    <p className="font-medium text-gray-800 truncate max-w-full px-4">{fallbackImage.name}</p>
                    <button type="button" onClick={() => { setFallbackImage(null); if(imageInputRef.current) imageInputRef.current.value = ''; }} className="mt-2 text-sm text-red-500 hover:underline">Remove</button>
                  </div>
                ) : (
                  <label htmlFor="image-upload" className="cursor-pointer text-sm text-gray-600">
                    Select fallback image (shown while video loads)
                  </label>
                )}
              </div>
            </div>
          </div>
        </div>

        {isUploading && (
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4 overflow-hidden">
            <div className="bg-cyan-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-gray-100">
          <button 
            type="submit" 
            disabled={isUploading || !file}
            className="btn-admin-gradient px-8 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isUploading ? `Uploading... ${progress}%` : 'Upload Video'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VideoUploadForm;