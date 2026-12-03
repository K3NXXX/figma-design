import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { DashboardPage } from './pages/DashboardPage';
import { LibraryPage } from './pages/LibraryPage';
import { BacklogPage } from './pages/BacklogPage';
import { StorePage } from './pages/StorePage';
import { StatisticsPage } from './pages/StatisticsPage';
import { AIHintsPage } from './pages/AIHintsPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { GamePage } from './pages/GamePage';

export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header onOpenSidebar={() => setSidebarOpen(true)} />
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/backlog" element={<BacklogPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/hints" element={<AIHintsPage />} />
        <Route path="/profile" element={<UserProfilePage />} />
        <Route path="/game" element={<GamePage />} />
      </Routes>
      <Footer />
    </>
  );
}
