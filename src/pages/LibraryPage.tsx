import { useState } from 'react';
import { libraryGames, type LibraryStatus } from '../data';
import { LibraryGameCard } from '../components/LibraryGameCard';
import '../components/Page.css';
import './LibraryPage.css';

type FilterTab = 'All' | LibraryStatus;

const TABS: { label: string; filter: FilterTab }[] = [
  { label: 'All', filter: 'All' },
  { label: 'Playing', filter: 'Playing' },
  { label: 'Completed', filter: 'Completed' },
  { label: 'Backlog', filter: 'Backlog' },
  { label: 'Wishlist', filter: 'Wishlist' },
];

const COUNTS: Record<FilterTab, number> = {
  All: libraryGames.length,
  Playing: libraryGames.filter(g => g.status === 'Playing').length,
  Completed: libraryGames.filter(g => g.status === 'Completed').length,
  Backlog: libraryGames.filter(g => g.status === 'Backlog').length,
  Wishlist: libraryGames.filter(g => g.status === 'Wishlist').length,
};

const ITEMS_PER_PAGE = 12;

export function LibraryPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [page, setPage] = useState(1);

  const filtered = activeTab === 'All'
    ? libraryGames
    : libraryGames.filter(g => g.status === activeTab);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const visible = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function handleTab(tab: FilterTab) {
    setActiveTab(tab);
    setPage(1);
  }

  return (
    <main className="page-main library-main">
      <div className="container">
        <h1 className="text-h1 page-title">Library</h1>

        <div className="lib-controls">
          <input
            className="lib-search text-body"
            type="search"
            placeholder="Search in library..."
            aria-label="Search in library"
          />
          <div className="lib-filters">
            <select className="lib-select text-button" aria-label="Genre filter">
              <option>All genres</option>
            </select>
            <select className="lib-select text-button" aria-label="Platform filter">
              <option>All platforms</option>
            </select>
            <select className="lib-select text-button" aria-label="Sort order">
              <option>Recently played</option>
            </select>
          </div>
        </div>

        <div className="lib-tabs" role="tablist">
          {TABS.map(({ label, filter }) => (
            <button
              key={filter}
              role="tab"
              aria-selected={activeTab === filter}
              className={`lib-tab text-button${activeTab === filter ? ' lib-tab--active' : ''}`}
              onClick={() => handleTab(filter)}
            >
              {label}&nbsp;&nbsp;{COUNTS[filter]}
            </button>
          ))}
        </div>

        <p className="lib-count text-caption">{filtered.length} games</p>

        <div className="lib-grid">
          {visible.map(game => (
            <LibraryGameCard key={game.id} game={game} />
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="lib-pagination" aria-label="Page navigation">
            <button
              className="lib-page-btn text-button"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Previous page"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                className={`lib-page-btn text-button${page === p ? ' lib-page-btn--active' : ''}`}
                onClick={() => setPage(p)}
                aria-current={page === p ? 'page' : undefined}
              >
                {p}
              </button>
            ))}
            <button
              className="lib-page-btn text-button"
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              ›
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}
