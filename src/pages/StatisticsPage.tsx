import { useState } from 'react';
import wukongCard from '../assets/wukong-card.png';
import doom from '../assets/doom.png';
import witcher from '../assets/witcher.png';
import backlogElden from '../assets/backlog-elden.png';
import backlogHades2 from '../assets/backlog-hades2.png';
import achievPlatinum from '../assets/achiev-platinum.svg';
import achievSpeedrunner from '../assets/achiev-speedrunner.svg';
import achievExplorer from '../assets/achiev-explorer.svg';
import achievSurvivor from '../assets/achiev-survivor.svg';
import '../components/Page.css';
import './StatisticsPage.css';

type StatTab = 'Week' | 'Month' | 'Year' | 'All time';

const statCards = [
  { label: 'Total playtime', value: '128 h', change: '+12% vs last month' },
  { label: 'Games played', value: '14', change: '+3 vs last month' },
  { label: 'Completed', value: '8', change: '+2 vs last month' },
  { label: 'Achievements', value: '236', change: '+18 vs last month' },
];

const playtimeData = [
  { day: 'Mon', label: '2.5 h', height: 79 },
  { day: 'Tue', label: '1.5 h', height: 48 },
  { day: 'Wed', label: '3 h',   height: 95 },
  { day: 'Thu', label: '2 h',   height: 63 },
  { day: 'Fri', label: '4.5 h', height: 143 },
  { day: 'Sat', label: '6 h',   height: 190 },
  { day: 'Sun', label: '5 h',   height: 158 },
];

const genrePills = ['Action 25%', 'Roguelike 20%', 'Other 15%'];

const mostPlayed = [
  { title: 'Black Myth: Wukong', hours: '42 h', fill: 100,    image: wukongCard },
  { title: 'Elden Ring',         hours: '31 h', fill: 73.75,  image: backlogElden },
  { title: 'The Witcher 3',      hours: '27 h', fill: 64.375, image: witcher },
  { title: 'Hades',              hours: '16 h', fill: 38.125, image: backlogHades2 },
  { title: 'Celeste',            hours: '9 h',  fill: 21.5,   image: wukongCard },
];

const sessions = [
  { title: 'Doom: The Dark Ages', date: 'Today, 19:30',      duration: '2 h 10 min', image: doom },
  { title: 'Black Myth: Wukong', date: 'Yesterday, 21:00',   duration: '1 h 45 min', image: wukongCard },
  { title: 'Hades',              date: 'Oct 27, 18:15',      duration: '55 min',      image: backlogHades2 },
  { title: 'The Witcher 3',      date: 'Oct 26, 20:40',      duration: '3 h 05 min', image: witcher },
  { title: 'Elden Ring',         date: 'Oct 25, 22:10',      duration: '2 h 30 min', image: backlogElden },
  { title: 'Celeste',            date: 'Oct 24, 17:20',      duration: '40 min',      image: wukongCard },
];

const achievements = [
  { name: 'Platinum',    game: 'Elden Ring',    icon: achievPlatinum },
  { name: 'Speedrunner', game: 'Celeste',        icon: achievSpeedrunner },
  { name: 'Explorer',    game: 'The Witcher',  icon: achievExplorer },
  { name: 'Survivor',    game: 'Hades',          icon: achievSurvivor },
];

export function StatisticsPage() {
  const [activeTab, setActiveTab] = useState<StatTab>('Month');

  return (
    <main className="page-main stats-main">
      <div className="container">
        <h1 className="text-h1 stats-title">Game Statistics</h1>

        <div className="stats-tabs">
          {(['Week', 'Month', 'Year', 'All time'] as StatTab[]).map(tab => (
            <button
              key={tab}
              className={`stats-tab text-button${activeTab === tab ? ' stats-tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="stats-cards">
          {statCards.map(card => (
            <div key={card.label} className="stats-card">
              <span className="stats-card__label text-caption">{card.label}</span>
              <span className="stats-card__value text-h1">{card.value}</span>
              <span className="stats-card__change text-caption">{card.change}</span>
            </div>
          ))}
        </div>

        <div className="stats-row2">
          <div className="stats-playtime-card">
            <div className="stats-playtime-header">
              <h3 className="text-h3">Playtime this week</h3>
              <span className="text-caption stats-playtime-sub">hours per day</span>
            </div>
            <div className="stats-chart">
              <div className="stats-chart__scroll">
                <div className="stats-chart__bars">
                  {playtimeData.map(d => (
                    <div key={d.day} className="stats-chart__col">
                      <span className="text-caption stats-chart__value">{d.label}</span>
                      <div className="stats-chart__bar" style={{ height: d.height }} />
                    </div>
                  ))}
                </div>
                <div className="stats-chart__baseline" />
                <div className="stats-chart__days">
                  {playtimeData.map(d => (
                    <div key={d.day} className="stats-chart__day text-caption">{d.day}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="stats-genre-card">
            <h3 className="text-h3">Playtime by genre</h3>
            <span className="text-caption stats-genre__sub">Top genre this month</span>
            <p className="text-h1 stats-genre__top">RPG · 40%</p>
            <span className="text-caption stats-genre__total">51 h of 128 h total</span>
            <div className="stats-genre__track">
              <div className="stats-genre__fill" />
            </div>
            <div className="stats-genre__pills">
              {genrePills.map(p => (
                <span key={p} className="stats-genre__pill text-caption">{p}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-row3">
          <div className="stats-played-card">
            <h3 className="text-h3 stats-played-card__title">Most played games</h3>
            <div className="stats-played-list">
              {mostPlayed.map(g => (
                <div key={g.title} className="stats-played-row">
                  <img className="stats-played-row__thumb" src={g.image} alt={g.title} />
                  <span className="text-button stats-played-row__name">{g.title}</span>
                  <div className="stats-played-row__track">
                    <div className="stats-played-row__fill" style={{ width: `${g.fill}%` }} />
                  </div>
                  <span className="text-caption stats-played-row__hours">{g.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="stats-achiev-card">
            <h3 className="text-h3">Achievements</h3>
            <div className="stats-achiev-top">
              <span className="text-h1">236</span>
              <span className="text-caption stats-achiev-unlocked">/ 410 unlocked</span>
            </div>
            <div className="stats-achiev-track">
              <div className="stats-achiev-fill" />
            </div>
            <div className="stats-achiev-grid">
              {achievements.map(a => (
                <div key={a.name} className="stats-achiev-badge">
                  <img className="stats-achiev-badge__icon" src={a.icon} alt={a.name} />
                  <div className="stats-achiev-badge__info">
                    <span className="text-button">{a.name}</span>
                    <span className="text-caption">{a.game}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-sessions">
          <h2 className="text-h2 stats-sessions__title">Recent sessions</h2>
          <div className="stats-sessions__list">
            {sessions.map(s => (
              <div key={s.date} className="stats-session-row">
                <img className="stats-session-row__thumb" src={s.image} alt={s.title} />
                <div className="stats-session-row__info">
                  <span className="text-button">{s.title}</span>
                  <span className="text-caption">{s.date}</span>
                </div>
                <span className="text-button stats-session-row__duration">{s.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
