import './DashboardSkeleton.css';
import '../components/Page.css';

export function DashboardSkeleton() {
  return (
    <main className="page-main">
      <div className="container">
        <div className="skel skel-title" />
        <div className="skel skel-hero" />

        <div className="skel skel-section-title" style={{ width: 163 }} />
        <div className="skel-cards">
          <div className="skel skel-card" />
          <div className="skel skel-card" />
          <div className="skel skel-card" />
        </div>

        <div className="skel skel-section-title" style={{ width: 228 }} />
        <div className="skel-rows">
          <div className="skel skel-row" />
          <div className="skel skel-row" />
          <div className="skel skel-row" />
        </div>

        <div className="skel skel-section-title" style={{ width: 154 }} />
        <div className="skel-news">
          <div className="skel skel-news-card" />
          <div className="skel skel-news-card" />
        </div>
      </div>
    </main>
  );
}
