import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { RecentlyPlayed } from './components/RecentlyPlayed';
import { Recommended } from './components/Recommended';
import { NewsEvents } from './components/NewsEvents';
import { Footer } from './components/Footer';
import './components/Page.css';

export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header onOpenSidebar={() => setSidebarOpen(true)} />
      <main className="page-main">
        <div className="container">
          <h1 className="text-h1 page-title">Dashboard</h1>
          <Hero />
          <RecentlyPlayed />
          <Recommended />
          <NewsEvents />
        </div>
      </main>
      <Footer />
    </>
  );
}
