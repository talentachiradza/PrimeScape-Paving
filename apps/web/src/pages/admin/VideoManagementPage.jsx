import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import VideoUploadManagement from '@/components/admin/VideoUploadManagement.jsx';

const VideoManagementPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link to="/admin" className="text-gray-500 hover:text-cyan-600 transition-colors mr-4">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-slate-900">Manage Background Videos</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <p className="text-gray-600">Upload and manage the background videos shown in the hero sections of the Home, Services, and About pages. Recommended format: MP4 or WebM (Max 100MB).</p>
        </div>

        <VideoUploadManagement />
      </main>
    </div>
  );
};

export default VideoManagementPage;