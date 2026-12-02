import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Newspaper, Briefcase, Image as ImageIcon, Settings, Package, Lightbulb, History, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    news: 0,
    portfolios: 0,
    gallery: 0,
    services: 0,
    products: 0,
    expertise: 0,
    recentProjects: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          newsData, 
          portfoliosData, 
          galleryData, 
          servicesData, 
          productsData,
          expertiseData,
          recentProjectsData
        ] = await Promise.all([
          pb.collection('news').getList(1, 1, { $autoCancel: false }),
          pb.collection('portfolios').getList(1, 1, { $autoCancel: false }),
          pb.collection('gallery').getList(1, 1, { $autoCancel: false }),
          pb.collection('services').getList(1, 1, { $autoCancel: false }),
          pb.collection('products').getList(1, 1, { $autoCancel: false }),
          pb.collection('expertise').getList(1, 1, { $autoCancel: false }),
          pb.collection('recentProjects').getList(1, 1, { $autoCancel: false })
        ]);

        setStats({
          news: newsData.totalItems,
          portfolios: portfoliosData.totalItems,
          gallery: galleryData.totalItems,
          services: servicesData.totalItems,
          products: productsData.totalItems,
          expertise: expertiseData.totalItems,
          recentProjects: recentProjectsData.totalItems
        });
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
        toast.error('Failed to load dashboard statistics');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { title: 'Total Expertise', value: stats.expertise, icon: Lightbulb, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { title: 'Recent Projects', value: stats.recentProjects, icon: History, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Total News', value: stats.news, icon: Newspaper, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Portfolios', value: stats.portfolios, icon: Briefcase, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { title: 'Gallery Images', value: stats.gallery, icon: ImageIcon, color: 'text-rose-500', bg: 'bg-rose-500/10' },
    { title: 'Services', value: stats.services, icon: Settings, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { title: 'Products', value: stats.products, icon: Package, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Card key={i} className="animate-pulse shadow-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 w-20 bg-muted rounded"></div>
              <div className="h-8 w-8 bg-muted rounded-full"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 w-12 bg-muted rounded mt-2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="shadow-sm border-border transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}