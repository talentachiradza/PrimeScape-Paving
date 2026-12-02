import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';
import { Image as ImageIcon, Layout, Briefcase, Package, Video, LogOut, ShieldCheck, Image as Images } from 'lucide-react';

const AdminDashboard = () => {
  const { currentAdmin, logout } = useAuth();

  const modules = [
    { title: 'Image Management', desc: 'Comprehensive image manager for all pages', icon: Images, path: '/admin/images', color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { title: 'Video URLs', desc: 'Manage YouTube background videos', icon: Video, path: '/admin/videos', color: 'text-rose-500', bg: 'bg-rose-50' },
    { title: 'Hero Images (Legacy)', desc: 'Manage top banner images', icon: Layout, path: '/admin/hero-images', color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'Service Images (Legacy)', desc: 'Manage images for the 6 service categories', icon: Briefcase, path: '/admin/service-images', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { title: 'Project Images (Legacy)', desc: 'Manage recent and portfolio project galleries', icon: ImageIcon, path: '/admin/project-images', color: 'text-purple-500', bg: 'bg-purple-50' },
    { title: 'Product Images (Legacy)', desc: 'Manage images for the 6 product categories', icon: Package, path: '/admin/product-images', color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <ShieldCheck className="text-cyan-600 mr-2" size={24} />
            <h1 className="text-xl font-bold text-slate-900">PrimeScape Admin</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500 hidden sm:inline-block">{currentAdmin?.email}</span>
            <button 
              onClick={logout}
              className="text-gray-500 hover:text-red-600 transition-colors flex items-center text-sm font-medium"
            >
              <LogOut size={16} className="mr-1" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Dashboard Overview</h2>
          <p className="text-gray-500 mt-2">Select a module below to manage website content.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, idx) => (
            <Link 
              key={idx} 
              to={mod.path}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md hover:border-cyan-300 transition-all duration-200 group"
            >
              <div className={`w-12 h-12 rounded-xl ${mod.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <mod.icon className={mod.color} size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition-colors">{mod.title}</h3>
              <p className="text-gray-500 text-sm">{mod.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;