import wukongCard from '../assets/wukong-card.png';
import doom from '../assets/doom.png';
import witcher from '../assets/witcher.png';
import lastofus from '../assets/lastofus.png';
import hades from '../assets/backlog-hades2.png';
import achievFirst from '../assets/achiev-firstblood.svg';
import achievCloud from '../assets/achiev-cloudwalker.svg';
import achievStaff from '../assets/achiev-staffmaster.svg';
import achievUnbroken from '../assets/achiev-unbroken.svg';
import friendAvatar from '../assets/friend-avatar.svg';
import '../components/Page.css';
import './GamePage.css';

const thumbnails = [wukongCard, doom, witcher, lastofus, hades];

const details = [
  { label: 'Version',        value: '1.0.3' },
  { label: 'Installed size', value: '130 GB' },
  { label: 'Developer',      value: 'Game Science' },
  { label: 'Release date',   value: 'Aug 20, 2024' },
  { label: 'Cloud saves',    value: 'Synced' },
];

const achievements = [
  { icon: achievFirst,    name: 'First Blood',  status: 'Unlocked · Oct 02' },
  { icon: achievCloud,    name: 'Cloud Walker', status: 'Unlocked · Oct 09' },
  { icon: achievStaff,    name: 'Staff Master', status: 'Unlocked · Oct 18' },
  { icon: achievUnbroken, name: 'Unbroken',     status: 'Locked' },
];

const updates = [
  {
    title: 'Patch 1.0.3',
    date: 'Oct 24, 2026',
    body: 'Fixed boss fight crashes, improved performance on mid-range GPUs and added new accessibility options.',
  },
  {
    title: 'Free DLC announced',
    date: 'Oct 12, 2026',
    body: 'A new story chapter arrives next month for all owners of the game.',
  },
];

const friends = [
  { name: 'Alex M.',  status: 'Playing now',          detail: '58 h played · Chapter 5' },
  { name: 'Dana K.',  status: 'Last online 2 h ago',  detail: '31 h played · Chapter 3' },
  { name: 'Max P.',   status: 'Last online yesterday', detail: '76 h played · Completed' },
];

const recentGames = [
  { title: 'Doom: The Dark Ages', image: doom },
  { title: 'The Witcher 3',       image: witcher },
  { title: 'The Last of Us 2',    image: lastofus },
  { title: 'Hades',               image: wukongCard },
];

export function GamePage() {
  return (
    <main className="page-main game-main">
      <div className="container">
        <div className="game-page-header">
          <h1 className="text-h1">Black Myth: Wukong</h1>
          <div className="game-page-actions">
            <button className="game-btn-outline text-button">Settings</button>
            <button className="game-btn-outline text-button">Store page</button>
          </div>
        </div>

        <div className="game-layout">
          <div className="game-left">
            <div className="game-media">
              <div className="game-hero">
                <img className="game-hero__img" src={wukongCard} alt="Black Myth: Wukong" />
                <div className="game-hero__overlay" />
                <div className="game-hero__bar">
                  <button className="game-hero__play text-button">Play</button>
                  <span className="text-caption game-hero__bar-info">Installed · 130 GB</span>
                </div>
              </div>
              <div className="game-thumbs">
                {thumbnails.map((src, i) => (
                  <img key={i} className={`game-thumb${i === 0 ? ' game-thumb--active' : ''}`} src={src} alt="" />
                ))}
              </div>
            </div>

            <section className="game-section game-section--progress">
              <h2 className="text-h2 game-section-title">Your progress</h2>
              <div className="game-progress-panel">
                <div className="game-progress-row">
                  <span className="text-button">Story</span>
                  <span className="text-caption">Chapter 4 of 6</span>
                </div>
                <div className="game-track">
                  <div className="game-track__fill game-track__fill--primary" style={{ width: '64%' }} />
                </div>
                <div className="game-progress-row">
                  <span className="text-button">Boss fights</span>
                  <span className="text-caption">9 / 14</span>
                </div>
                <div className="game-track">
                  <div className="game-track__fill game-track__fill--primary" style={{ width: '64%' }} />
                </div>
                <div className="game-progress-row">
                  <span className="text-button">Achievements</span>
                  <span className="text-caption">18 / 45</span>
                </div>
                <div className="game-track">
                  <div className="game-track__fill game-track__fill--green" style={{ width: '40%' }} />
                </div>
              </div>
            </section>

            <section className="game-section game-section--updates">
              <h2 className="text-h2 game-section-title">Updates</h2>
              <div className="game-updates-grid">
                {updates.map(u => (
                  <div key={u.title} className="game-update-card">
                    <h3 className="text-h3 game-update-card__title">{u.title}</h3>
                    <span className="text-caption game-update-card__date">{u.date}</span>
                    <p className="text-body game-update-card__body">{u.body}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>

          <div className="game-right">
            <div className="game-info-card">
              <div className="game-info-top">
                <img className="game-info-cover" src={wukongCard} alt="Black Myth: Wukong" />
                <div className="game-info-meta">
                  <h2 className="text-h2 game-info-title">Black Myth: Wukong</h2>
                  <span className="text-caption game-info-sub">Installed · Version 1.0.3</span>
                  <div className="game-status-pill">
                    <span className="text-caption">Playing</span>
                  </div>
                </div>
              </div>
              <div className="game-stats">
                <div className="game-stat-row">
                  <span className="text-caption">Playtime</span>
                  <span className="text-button">42 h 15 min</span>
                </div>
                <div className="game-stat-row">
                  <span className="text-caption">Last played</span>
                  <span className="text-button">Oct 27, 2026</span>
                </div>
                <div className="game-stat-row">
                  <span className="text-caption">Achievements</span>
                  <span className="text-button">18 / 45</span>
                </div>
              </div>
              <div className="game-track game-track--achiev">
                <div className="game-track__fill game-track__fill--green" style={{ width: '40%' }} />
              </div>
              <button className="game-play-btn text-button">Play</button>
            </div>

            <section className="game-section game-section--details">
              <h2 className="text-h2 game-section-title">Game details</h2>
              {details.map(d => (
                <div key={d.label} className="game-detail-row">
                  <span className="text-caption">{d.label}</span>
                  <span className="text-button">{d.value}</span>
                </div>
              ))}
            </section>

            <section className="game-section game-section--achievements">
              <h2 className="text-h2 game-section-title">Achievements</h2>
              {achievements.map(a => (
                <div key={a.name} className="game-achiev-row">
                  <img className="game-achiev-icon" src={a.icon} alt="" />
                  <div className="game-achiev-info">
                    <span className="text-button">{a.name}</span>
                    <span className="text-caption">{a.status}</span>
                  </div>
                </div>
              ))}
            </section>
          </div>
          <section className="game-section game-section--friends game-full-width">
            <h2 className="text-h2 game-section-title">Friends who play</h2>
            <div className="game-friends-grid">
              {friends.map(f => (
                <div key={f.name} className="game-friend-card">
                  <div className="game-friend-header">
                    <img className="game-friend-avatar" src={friendAvatar} alt={f.name} />
                    <div className="game-friend-info">
                      <span className="text-button">{f.name}</span>
                      <span className="text-caption">{f.status}</span>
                    </div>
                  </div>
                  <span className="text-body">{f.detail}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="game-section game-section--recents game-full-width">
            <h2 className="text-h2 game-section-title">Recently played</h2>
            <div className="game-recents-grid">
              {recentGames.map(g => (
                <div key={g.title} className="game-recent-card">
                  <img className="game-recent-cover" src={g.image} alt={g.title} />
                  <span className="text-button game-recent-title">{g.title}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
