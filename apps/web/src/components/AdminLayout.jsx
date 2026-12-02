import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';
import { 
  LayoutDashboard, 
  FileText, 
  Wrench, 
  Package, 
  Image as ImageIcon, 
  Phone, 
  Inbox, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

const AdminLayout = ({ children, title }) => {
  const { logout, currentAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/primescapeadmin');
  };

  const navItems = [
    { path: '/primescapeadmin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/primescapeadmin/content', label: 'Content Management', icon: FileText },
    { path: '/primescapeadmin/services', label: 'Services', icon: Wrench },
    { path: '/primescapeadmin/products', label: 'Products', icon: Package },
    { path: '/primescapeadmin/gallery', label: 'Gallery', icon: ImageIcon },
    { path: '/primescapeadmin/contact', label: 'Contact Info', icon: Phone },
    { path: '/primescapeadmin/submissions', label: 'Form Submissions', icon: Inbox },
  ];

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white tracking-tight">PrimeScape<span className="text-[var(--admin-cyan)]">Admin</span></h2>
        <p className="text-sm text-gray-400 mt-1">Welcome, {currentAdmin?.email?.split('@')[0] || 'Admin'}</p>
      </div>
      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-[var(--admin-cyan)]/10 text-[var(--admin-cyan)] border border-[var(--admin-cyan)]/20' 
                  : 'text-gray-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-red-400 hover:bg-red-400/10 hover:text-red-300 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-[var(--admin-light-bg)] font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col admin-sidebar fixed inset-y-0 left-0 z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Mobile Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--admin-dark-navy)] transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button 
                className="md:hidden mr-4 text-gray-600 hover:text-[var(--admin-cyan)]"
                onClick={() => setIsMobileOpen(true)}
              >
                <Menu size={24} />
              </button>
              <h1 className="text-2xl font-bold text-[var(--admin-navy)]">{title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-[var(--admin-cyan)] font-medium">
                View Live Site ↗
              </a>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;