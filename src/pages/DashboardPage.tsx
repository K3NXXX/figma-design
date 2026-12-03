import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { RecentlyPlayed } from '../components/RecentlyPlayed';
import { Recommended } from '../components/Recommended';
import { NewsEvents } from '../components/NewsEvents';
import { DashboardSkeleton } from '../components/DashboardSkeleton';
import '../components/Page.css';

export function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <main className="page-main">
      <div className="container">
        <h1 className="text-h1 page-title">Dashboard</h1>
        <Hero />
        <RecentlyPlayed />
        <Recommended />
        <NewsEvents />
      </div>
    </main>
  );
}
