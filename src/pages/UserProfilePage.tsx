import { useState } from 'react';
import avatar from '../assets/avatar.png';
import doom from '../assets/doom.png';
import wukongCard from '../assets/wukong-card.png';
import backlogHades2 from '../assets/backlog-hades2.png';
import witcher from '../assets/witcher.png';
import backlogElden from '../assets/backlog-elden.png';
import '../components/Page.css';
import './UserProfilePage.css';

const platforms = [
  { letter: 'S', name: 'Steam',      connected: true },
  { letter: 'E', name: 'Epic Games', connected: true },
  { letter: 'G', name: 'GOG',        connected: false },
  { letter: 'X', name: 'Xbox',       connected: false },
];

const preferences = [
  { label: 'Email notifications', desc: 'News and events from GameOS',          on: true },
  { label: 'Price drop alerts',   desc: 'Notify when wishlist games are discounted', on: true },
  { label: 'AI hints',            desc: 'Allow the assistant to use my library', on: true },
  { label: 'Show playtime publicly', desc: 'Visible on my public profile',      on: false },
];

const purchases = [
  { title: 'Doom: The Dark Ages',    date: 'Oct 21, 2026', price: '€69.99', image: doom },
  { title: 'Black Myth: Wukong',     date: 'Oct 12, 2026', price: '€59.99', image: wukongCard },
  { title: 'Hades',                  date: 'Sep 30, 2026', price: '€24.99', image: backlogHades2 },
  { title: 'The Witcher 3: Wild Hunt', date: 'Sep 14, 2026', price: '€29.99', image: witcher },
  { title: 'Celeste',                date: 'Aug 28, 2026', price: '€9.99',  image: backlogElden },
];

export function UserProfilePage() {
  const [prefs, setPrefs] = useState(preferences.map(p => p.on));

  return (
    <main className="page-main profile-main">
      <div className="container">
        <h1 className="text-h1 profile-title">User Profile</h1>

        <div className="profile-grid">
          <div className="profile-left">
            <div className="profile-card">
              <img className="profile-avatar" src={avatar} alt="Alex Morgan" />
              <h2 className="text-h2 profile-name">Alex Morgan</h2>
              <span className="text-caption profile-email">alex.morgan@gameos.com</span>
              <button className="profile-change-photo text-button">Change photo</button>
              <div className="profile-divider" />
              <div className="profile-stats">
                <div className="profile-stat">
                  <span className="text-h3 profile-stat__val">14</span>
                  <span className="text-caption">Games</span>
                </div>
                <div className="profile-stat">
                  <span className="text-h3 profile-stat__val">128 h</span>
                  <span className="text-caption">Playtime</span>
                </div>
                <div className="profile-stat">
                  <span className="text-h3 profile-stat__val">8</span>
                  <span className="text-caption">Completed</span>
                </div>
              </div>
              <span className="text-caption profile-member">Member since 2023</span>
            </div>

            <div className="profile-panel profile-platforms">
              <h3 className="text-h3 profile-panel__title">Connected platforms</h3>
              {platforms.map(p => (
                <div key={p.name} className="platform-row">
                  <div className="platform-icon">{p.letter}</div>
                  <span className="text-button profile-platform-name">{p.name}</span>
                  {p.connected
                    ? <span className="text-caption platform-connected">Connected</span>
                    : <button className="profile-btn-outline text-button">Connect</button>
                  }
                </div>
              ))}
            </div>

            <div className="profile-panel profile-security">
              <h3 className="text-h3 profile-panel__title">Security</h3>
              <div className="security-row">
                <span className="text-button">Password</span>
                <button className="profile-btn-outline text-button">Change</button>
              </div>
              <div className="security-row">
                <span className="text-button">Two-factor authentication</span>
                <div className="toggle toggle--on">
                  <span className="toggle__dot" />
                </div>
              </div>
              <span className="text-caption security-last">Last sign-in: today, 18:42</span>
            </div>
          </div>

          <div className="profile-right">
            <div className="profile-panel profile-info">
              <h3 className="text-h3 profile-panel__title">Personal information</h3>
              <div className="info-grid">
                <div className="info-field">
                  <label className="text-caption info-label">Full name</label>
                  <div className="info-input text-body">Alex Morgan</div>
                </div>
                <div className="info-field">
                  <label className="text-caption info-label">Email</label>
                  <div className="info-input text-body">alex.morgan@gameos.com</div>
                </div>
                <div className="info-field">
                  <label className="text-caption info-label">Username</label>
                  <div className="info-input text-body">alex_gamer</div>
                </div>
                <div className="info-field">
                  <label className="text-caption info-label">Country</label>
                  <div className="info-input text-body">Ukraine</div>
                </div>
                <div className="info-field">
                  <label className="text-caption info-label">Language</label>
                  <div className="info-input text-body">English</div>
                </div>
                <div className="info-field">
                  <label className="text-caption info-label">Time zone</label>
                  <div className="info-input text-body">UTC+02:00</div>
                </div>
              </div>
              <div className="info-actions">
                <button className="profile-btn-primary text-button">Save changes</button>
                <button className="profile-btn-outline text-button">Cancel</button>
              </div>
            </div>

            <div className="profile-panel profile-prefs">
              <h3 className="text-h3 profile-panel__title">Preferences</h3>
              {preferences.map((pref, i) => (
                <div key={pref.label} className="pref-row">
                  <div className="pref-row__info">
                    <span className="text-button">{pref.label}</span>
                    <span className="text-caption pref-desc">{pref.desc}</span>
                  </div>
                  <button
                    className={`toggle${prefs[i] ? ' toggle--on' : ' toggle--off'}`}
                    onClick={() => setPrefs(p => p.map((v, j) => j === i ? !v : v))}
                    aria-label={pref.label}
                  >
                    <span className="toggle__dot" />
                  </button>
                </div>
              ))}
            </div>

            <div className="profile-panel profile-payment">
              <h3 className="text-h3 profile-panel__title">Payment</h3>
              <div className="payment-card">
                <div className="payment-card__icon" />
                <div className="payment-card__info">
                  <span className="text-button">Visa •••• 4242</span>
                  <span className="text-caption">Expires 08/28</span>
                </div>
                <button className="profile-btn-outline text-button payment-remove">Remove</button>
              </div>
              <button className="profile-btn-outline text-button payment-add">+ Add payment method</button>
            </div>
          </div>

          <div className="profile-panel profile-history">
            <h3 className="text-h3 profile-panel__title">Purchase history</h3>
            <div className="purchase-list">
              {purchases.map(p => (
                <div key={p.date + p.title} className="purchase-row">
                  <img className="purchase-row__thumb" src={p.image} alt={p.title} />
                  <div className="purchase-row__info">
                    <span className="text-button">{p.title}</span>
                    <span className="text-caption">{p.date}</span>
                  </div>
                  <span className="text-caption purchase-row__status">Completed</span>
                  <span className="text-button purchase-row__price">{p.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
