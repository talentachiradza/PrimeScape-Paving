import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx';
import { Toaster } from 'sonner';
import AdminDashboard from '@/components/admin/AdminDashboard.jsx';
import NewsManagement from '@/components/admin/NewsManagement.jsx';
import PortfolioManagement from '@/components/admin/PortfolioManagement.jsx';
import GalleryManagement from '@/components/admin/GalleryManagement.jsx';
import ServicesManagement from '@/components/admin/ServicesManagement.jsx';
import ProductsManagement from '@/components/admin/ProductsManagement.jsx';
import ExpertiseManagement from '@/components/admin/ExpertiseManagement.jsx';
import RecentProjectsManagement from '@/components/admin/RecentProjectsManagement.jsx';

export default function AdminContentManagementPage() {
  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <Helmet>
        <title>Content Management - Admin</title>
      </Helmet>
      <Toaster position="top-right" richColors />
      
      <header className="bg-background border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link to="/admin" className="text-muted-foreground hover:text-primary transition-colors mr-4 bg-muted/50 p-2 rounded-full hover:bg-primary/10">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-foreground">Content Management System</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dashboard Statistics Section */}
        <AdminDashboard />

        {/* Tabbed Content Management System */}
        <div className="bg-background border rounded-xl shadow-sm overflow-hidden">
          <Tabs defaultValue="expertise" className="w-full">
            <div className="border-b px-6 pt-6 overflow-x-auto">
              <TabsList className="mb-4 inline-flex min-w-max">
                <TabsTrigger value="expertise">Expertise</TabsTrigger>
                <TabsTrigger value="recent-projects">Recent Projects</TabsTrigger>
                <TabsTrigger value="news">News</TabsTrigger>
                <TabsTrigger value="portfolios">Portfolios</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="products">Products</TabsTrigger>
              </TabsList>
            </div>
            
            <div className="p-6">
              <TabsContent value="expertise" className="m-0 focus-visible:outline-none">
                <ExpertiseManagement />
              </TabsContent>
              <TabsContent value="recent-projects" className="m-0 focus-visible:outline-none">
                <RecentProjectsManagement />
              </TabsContent>
              <TabsContent value="news" className="m-0 focus-visible:outline-none">
                <NewsManagement />
              </TabsContent>
              <TabsContent value="portfolios" className="m-0 focus-visible:outline-none">
                <PortfolioManagement />
              </TabsContent>
              <TabsContent value="gallery" className="m-0 focus-visible:outline-none">
                <GalleryManagement />
              </TabsContent>
              <TabsContent value="services" className="m-0 focus-visible:outline-none">
                <ServicesManagement />
              </TabsContent>
              <TabsContent value="products" className="m-0 focus-visible:outline-none">
                <ProductsManagement />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
    </div>
  );
}