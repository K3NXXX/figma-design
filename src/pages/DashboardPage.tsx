import { Hero } from '../components/Hero';
import { RecentlyPlayed } from '../components/RecentlyPlayed';
import { Recommended } from '../components/Recommended';
import { NewsEvents } from '../components/NewsEvents';
import '../components/Page.css';

export function DashboardPage() {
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
