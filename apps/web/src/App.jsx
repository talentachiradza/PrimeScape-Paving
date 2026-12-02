import React from 'react';
import { Route, Routes, BrowserRouter as Router, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import FloatingButtons from '@/components/FloatingButtons.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';
import ProtectedAdminRoute from '@/components/ProtectedAdminRoute.jsx';

// Public Pages
import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ServicesPage from '@/pages/ServicesPage.jsx';
import ServiceDetailPage from '@/pages/ServiceDetailPage.jsx';
import GalleryPage from '@/pages/GalleryPage.jsx';
import PortfolioPage from '@/pages/PortfolioPage.jsx';
import PortfolioDetailPage from '@/pages/PortfolioDetailPage.jsx';
import FAQPage from '@/pages/FAQPage.jsx';
import HireUsPage from '@/pages/HireUsPage.jsx';
import ProductsPage from '@/pages/ProductsPage.jsx';
import ProductDetailPage from '@/pages/ProductDetailPage.jsx';
import WhyUsPage from '@/pages/WhyUsPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import BookingPage from '@/pages/BookingPage.jsx';
import GardenDesignPage from '@/pages/GardenDesignPage.jsx';
import NewsPage from '@/pages/NewsPage.jsx';
import NewsDetailPage from '@/pages/NewsDetailPage.jsx';
import ExpertisePage from '@/pages/ExpertisePage.jsx';
import ExpertiseDetailPage from '@/pages/ExpertiseDetailPage.jsx';
import RecentProjectsPage from '@/pages/RecentProjectsPage.jsx';
import RecentProjectsDetailPage from '@/pages/RecentProjectsDetailPage.jsx';

// Admin Pages
import AdminLoginPage from '@/pages/admin/AdminLoginPage.jsx';
import AdminDashboard from '@/pages/admin/AdminDashboard.jsx';
import HeroImageManagement from '@/pages/admin/HeroImageManagement.jsx';
import ServiceDetailImageManagement from '@/pages/admin/ServiceDetailImageManagement.jsx';
import ProjectImageManagement from '@/pages/admin/ProjectImageManagement.jsx';
import ProductCategoryImageManagement from '@/pages/admin/ProductCategoryImageManagement.jsx';
import VideoManagementPage from '@/pages/admin/VideoManagementPage.jsx';
import AdminContentManagementPage from '@/pages/admin/AdminContentManagementPage.jsx';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/service/:id" element={<ServiceDetailPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/hire-us" element={<HireUsPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/garden-design" element={<GardenDesignPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path="/expertise" element={<ExpertisePage />} />
        <Route path="/expertise/:id" element={<ExpertiseDetailPage />} />
        <Route path="/recent-projects" element={<RecentProjectsPage />} />
        <Route path="/recent-projects/:id" element={<RecentProjectsDetailPage />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>} />
        <Route path="/admin/content-management" element={<ProtectedAdminRoute><AdminContentManagementPage /></ProtectedAdminRoute>} />
        <Route path="/admin/hero-images" element={<ProtectedAdminRoute><HeroImageManagement /></ProtectedAdminRoute>} />
        <Route path="/admin/service-images" element={<ProtectedAdminRoute><ServiceDetailImageManagement /></ProtectedAdminRoute>} />
        <Route path="/admin/project-images" element={<ProtectedAdminRoute><ProjectImageManagement /></ProtectedAdminRoute>} />
        <Route path="/admin/product-images" element={<ProtectedAdminRoute><ProductCategoryImageManagement /></ProtectedAdminRoute>} />
        <Route path="/admin/videos" element={<ProtectedAdminRoute><VideoManagementPage /></ProtectedAdminRoute>} />
        
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-background">
          <AnimatedRoutes />
          <Routes>
            <Route path="/admin/*" element={null} />
            <Route path="*" element={<FloatingButtons />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;