import React, { useState, useEffect, useRef } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { X, Save, Upload, CheckCircle } from 'lucide-react';
import VideoPreview from '@/components/VideoPreview.jsx';

const VideoEditModal = ({ video, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    heroPage: ''
  });
  const [newVideoFile, setNewVideoFile] = useState(null);
  const [newFallbackImage, setNewFallbackImage] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const videoInputRef = useRef(null);
  const imageInputRef = useRef(null);

  useEffect(() => {
    if (video) {
      setFormData({
        title: video.title || '',
        description: video.description || '',
        heroPage: video.heroPage || ''
      });
    }
  }, [video]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 104857600) {
      setNewVideoFile(file);
      setError('');
    } else if (file) {
      setError('Video file exceeds 100MB limit.');
      if (videoInputRef.current) videoInputRef.current.value = '';
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 20971520) {
      setNewFallbackImage(file);
      setError('');
    } else if (file) {
      setError('Image file exceeds 20MB limit.');
      if (imageInputRef.current) imageInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');
    
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('heroPage', formData.heroPage);
      
      if (newVideoFile) {
        data.append('videoFile', newVideoFile);
      }
      if (newFallbackImage) {
        data.append('fallbackImage', newFallbackImage);
      }

      await pb.collection('videos').update(video.id, data, { $autoCancel: false });
      onSave();
    } catch (err) {
      console.error('Error updating video:', err);
      setError(err.message || 'Failed to update video details.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!video) return null;

  const currentVideoUrl = video.videoFile ? pb.files.getUrl(video, video.videoFile) : null;
  const currentFallbackUrl = video.fallbackImage ? pb.files.getUrl(video, video.fallbackImage) : null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-slate-900">Edit Video Details</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
              {error}
            </div>
          )}

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Current Media Preview</p>
            <VideoPreview videoUrl={currentVideoUrl} fallbackUrl={currentFallbackUrl} title={video.title} />
          </div>

          <form id="edit-video-form" onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input 
                type="text" 
                name="title"
                value={formData.title} 
                onChange={handleChange} 
                className="admin-input" 
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                name="description"
                value={formData.description} 
                onChange={handleChange} 
                className="admin-input h-24" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Set as Hero Background For:</label>
              <select 
                name="heroPage"
                value={formData.heroPage} 
                onChange={handleChange} 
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
              <p className="text-xs text-gray-500 mt-1">
                Selecting a page will make this video the background for that page's top section.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Replace Video File</label>
                <div className="border border-dashed border-gray-300 rounded-lg p-3 text-center hover:bg-gray-50 transition-colors">
                  <input 
                    ref={videoInputRef}
                    id="edit-video-upload"
                    type="file" 
                    accept="video/mp4,video/webm,video/quicktime,video/x-msvideo" 
                    onChange={handleVideoChange}
                    className="hidden" 
                  />
                  {newVideoFile ? (
                    <div className="flex flex-col items-center">
                      <CheckCircle className="text-cyan-500 mb-1" size={20} />
                      <p className="text-xs font-medium text-gray-800 truncate max-w-full px-2">{newVideoFile.name}</p>
                      <button type="button" onClick={() => { setNewVideoFile(null); if(videoInputRef.current) videoInputRef.current.value = ''; }} className="mt-1 text-xs text-red-500 hover:underline">Remove</button>
                    </div>
                  ) : (
                    <label htmlFor="edit-video-upload" className="cursor-pointer flex flex-col items-center">
                      <Upload className="text-gray-400 mb-1" size={20} />
                      <p className="text-xs text-gray-600">Select new video</p>
                    </label>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Replace Fallback Image</label>
                <div className="border border-dashed border-gray-300 rounded-lg p-3 text-center hover:bg-gray-50 transition-colors">
                  <input 
                    ref={imageInputRef}
                    id="edit-image-upload"
                    type="file" 
                    accept="image/jpeg,image/png,image/webp" 
                    onChange={handleImageChange}
                    className="hidden" 
                  />
                  {newFallbackImage ? (
                    <div className="flex flex-col items-center">
                      <CheckCircle className="text-cyan-500 mb-1" size={20} />
                      <p className="text-xs font-medium text-gray-800 truncate max-w-full px-2">{newFallbackImage.name}</p>
                      <button type="button" onClick={() => { setNewFallbackImage(null); if(imageInputRef.current) imageInputRef.current.value = ''; }} className="mt-1 text-xs text-red-500 hover:underline">Remove</button>
                    </div>
                  ) : (
                    <label htmlFor="edit-image-upload" className="cursor-pointer flex flex-col items-center">
                      <Upload className="text-gray-400 mb-1" size={20} />
                      <p className="text-xs text-gray-600">Select new image</p>
                    </label>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end space-x-3">
          <button 
            type="button" 
            onClick={onClose} 
            className="px-6 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            form="edit-video-form"
            disabled={isSaving}
            className="btn-admin-gradient px-6 py-2 flex items-center disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : <><Save size={18} className="mr-2" /> Save Changes</>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoEditModal;