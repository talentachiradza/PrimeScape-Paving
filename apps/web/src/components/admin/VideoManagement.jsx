import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Search, Edit2, Trash2, MonitorPlay } from 'lucide-react';
import VideoPreview from '@/components/VideoPreview.jsx';
import VideoEditModal from '@/components/admin/VideoEditModal.jsx';

const VideoManagement = ({ refreshTrigger }) => {
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingVideo, setEditingVideo] = useState(null);

  const fetchVideos = async () => {
    setIsLoading(true);
    try {
      const records = await pb.collection('videos').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setVideos(records);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this video? This action cannot be undone.')) {
      try {
        await pb.collection('videos').delete(id, { $autoCancel: false });
        setVideos(videos.filter(v => v.id !== id));
      } catch (error) {
        console.error('Error deleting video:', error);
        alert('Failed to delete video.');
      }
    }
  };

  const filteredVideos = videos.filter(v => 
    v.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (v.description && v.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="admin-card">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-xl font-bold text-slate-900">Video Library</h3>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search videos..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-cyan-500 outline-none text-sm"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white flex flex-col animate-pulse">
              <div className="h-32 bg-gray-200"></div>
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredVideos.length === 0 ? (
        <div className="py-12 text-center text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
          No videos found. Upload one above to get started.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map(video => (
            <div key={video.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white flex flex-col">
              <div className="p-3 border-b border-gray-100 bg-gray-50">
                <VideoPreview 
                  videoUrl={video.videoFile ? pb.files.getUrl(video, video.videoFile) : null} 
                  fallbackUrl={video.fallbackImage ? pb.files.getUrl(video, video.fallbackImage) : null}
                  title={video.title}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h4 className="font-bold text-gray-900 truncate mb-1" title={video.title}>{video.title}</h4>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2 flex-1">{video.description || 'No description'}</p>
                
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                  <div className="flex items-center">
                    {video.heroPage ? (
                      <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-cyan-50 text-cyan-700 border border-cyan-200">
                        <MonitorPlay size={12} className="mr-1" /> Hero: {video.heroPage}
                      </span>
                    ) : (
                      <span className="text-[10px] text-gray-400">Not assigned</span>
                    )}
                  </div>
                  <div className="flex space-x-1">
                    <button 
                      onClick={() => setEditingVideo(video)}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(video.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingVideo && (
        <VideoEditModal 
          video={editingVideo} 
          onClose={() => setEditingVideo(null)} 
          onSave={() => {
            setEditingVideo(null);
            fetchVideos();
          }} 
        />
      )}
    </div>
  );
};

export default VideoManagement;