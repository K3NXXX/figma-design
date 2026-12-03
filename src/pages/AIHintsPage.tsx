import { useState } from 'react';
import wukongCard from '../assets/wukong-card.png';
import backlogHades2 from '../assets/backlog-hades2.png';
import backlogElden from '../assets/backlog-elden.png';
import '../components/Page.css';
import './AIHintsPage.css';

const chatHistory = [
  { label: "Tonight's pick", active: true },
  { label: 'Short games under 10 h', active: false },
  { label: 'Wukong boss tips', active: false },
  { label: 'Games like Hades', active: false },
  { label: 'Plan my backlog', active: false },
  { label: 'Cozy game ideas', active: false },
  { label: 'Hidden gems', active: false },
  { label: 'Co-op suggestions', active: false },
  { label: 'Best RPGs of the year', active: false },
];

const quickRequests = [
  'What should I play tonight?',
  'Short games under 10 h',
  'Games like Hades',
  'Hidden gems in my library',
  'Plan my backlog',
  'Boss fight tips',
  'Co-op suggestions',
  'Cozy game ideas',
];

const savedHints = [
  { title: 'Wukong boss 2 tips', date: 'Saved today' },
  { title: 'Best short games', date: 'Saved yesterday' },
  { title: 'Cozy picks for evenings', date: 'Oct 27' },
  { title: 'Hades build ideas', date: 'Oct 25' },
  { title: 'Backlog order', date: 'Oct 24' },
  { title: 'Hidden gems list', date: 'Oct 22' },
  { title: 'Co-op picks', date: 'Oct 20' },
];

const gameSuggestions = [
  { title: 'Celeste', meta: 'Platformer · ~9 h · quick sessions', image: wukongCard },
  { title: 'Hades', meta: 'Roguelike · runs of 30 min', image: backlogHades2 },
  { title: 'Portal 2', meta: 'Puzzle · ~8 h · relaxed pace', image: backlogElden },
];

export function AIHintsPage() {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(true);
  const [savedOpen, setSavedOpen] = useState(true);
  const [savedShowAll, setSavedShowAll] = useState(false);

  return (
    <main className="page-main ai-main">
      <div className="container">
        <h1 className="text-h1 ai-title">AI Hints</h1>

        <div className="ai-layout">
          <aside className="ai-sidebar">
            <button className="ai-sidebar__toggle" onClick={() => setHistoryOpen(o => !o)}>
              <span className="text-h3">Chat history</span>
              <span className="ai-sidebar__count text-caption">{chatHistory.length}</span>
              <svg className={`ai-sidebar__chevron${historyOpen ? ' ai-sidebar__chevron--open' : ''}`} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6l4 4 4-4" stroke="#f5f5f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className={`ai-history${historyOpen ? ' ai-history--open' : ''}`}>
              {chatHistory.map(item => (
                <button
                  key={item.label}
                  className={`ai-history__item${item.active ? ' ai-history__item--active' : ''}`}
                >
                  {item.active && <span className="ai-history__accent" />}
                  <span className="text-button">{item.label}</span>
                </button>
              ))}
            </div>
          </aside>


          <div className="ai-chat">
            <div className="ai-chat__header">
              <div className="ai-avatar ai-avatar--md">AI</div>
              <div className="ai-chat__info">
                <h3 className="text-h3">GameOS Assistant</h3>
                <div className="ai-chat__status">
                  <span className="ai-online-dot" />
                  <span className="text-caption">Online</span>
                </div>
              </div>
            </div>
            <div className="ai-chat__divider" />

            <div className="ai-chat__messages">
              <div className="ai-msg ai-msg--user">
                <div className="ai-bubble ai-bubble--user text-body">
                  What should I play tonight? I have about 2 hours.
                </div>
              </div>

              <div className="ai-msg ai-msg--ai">
                <div className="ai-avatar ai-avatar--sm">AI</div>
                <div className="ai-msg__body">
                  <div className="ai-bubble ai-bubble--ai text-body">
                    Based on your library and backlog, here are 3 short picks that fit into 2 hours:
                  </div>
                  <div className="ai-bubble ai-bubble--ai text-body ai-suggestions-summary">
                    Based on your library and mood, I suggest Celeste, Hades or Portal 2.
                  </div>
                  <div className="ai-suggestions">
                    {gameSuggestions.map(g => (
                      <div key={g.title} className="ai-suggestion">
                        <img className="ai-suggestion__thumb" src={g.image} alt={g.title} />
                        <div className="ai-suggestion__info">
                          <span className="text-button">{g.title}</span>
                          <span className="text-caption">{g.meta}</span>
                        </div>
                        <button className="ai-suggestion__btn text-caption">Add to backlog</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ai-msg ai-msg--user">
                <div className="ai-bubble ai-bubble--user text-body">
                  Something calm, no combat.
                </div>
              </div>

              <div className="ai-msg ai-msg--ai">
                <div className="ai-avatar ai-avatar--sm">AI</div>
                <div className="ai-msg__body">
                  <div className="ai-bubble ai-bubble--ai text-body">
                    Try Stardew Valley: you already have 88 h there, and a short session is perfect to relax. Celeste is a good option if you want a quick, light challenge.
                  </div>
                </div>
              </div>

              <div className="ai-msg ai-msg--user">
                <div className="ai-bubble ai-bubble--user text-body">
                  Give me tips for the second boss in Black Myth: Wukong.
                </div>
              </div>

              <div className="ai-msg ai-msg--ai">
                <div className="ai-avatar ai-avatar--sm">AI</div>
                <div className="ai-msg__body">
                  <div className="ai-bubble ai-bubble--ai text-body">
                    <p className="ai-bubble__p">1. Keep your distance in phase one and dodge after the second swing.</p>
                    <p className="ai-bubble__p">2. Use spirit skills when the boss is staggered.</p>
                    <p className="ai-bubble__p ai-bubble__p--last">3. Save a healing gourd for the final phase.</p>
                  </div>
                </div>
              </div>

              <div className="ai-msg ai-msg--user">
                <div className="ai-bubble ai-bubble--user text-body">
                  Thanks! Add Stardew Valley to my backlog.
                </div>
              </div>

              <div className="ai-msg ai-msg--ai">
                <div className="ai-avatar ai-avatar--sm">AI</div>
                <div className="ai-msg__body">
                  <div className="ai-bubble ai-bubble--ai text-body">
                    Done. Stardew Valley is now in your backlog with Low priority.
                  </div>
                </div>
              </div>
            </div>

            <div className="ai-chat__input-row">
              <input
                className="ai-chat__input text-body"
                placeholder="Ask for a game hint..."
                readOnly
              />
              <button className="ai-chat__send">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="ai-right">
            <div className="ai-quick">
              <button className="ai-panel__toggle" onClick={() => setQuickOpen(o => !o)}>
                <span className="text-h3">Quick requests</span>
                <span className="ai-panel__count text-caption">{quickRequests.length}</span>
                <svg className={`ai-panel__chevron${quickOpen ? ' ai-panel__chevron--open' : ''}`} width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6l4 4 4-4" stroke="#f5f5f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <h3 className="text-h3 ai-panel__title ai-panel__title--quick">Quick requests</h3>
              <div className={`ai-quick__list${quickOpen ? '' : ' ai-quick__list--closed'}`}>
                {quickRequests.map(r => (
                  <button key={r} className="ai-quick__item text-button">{r}</button>
                ))}
              </div>
            </div>

            <div className="ai-usage">
              <h3 className="text-h3 ai-panel__title">Usage</h3>
              <div className="ai-usage__count">
                <span className="text-h1 ai-usage__num">24</span>
                <span className="text-caption ai-usage__of">/ 100 hints this month</span>
              </div>
              <div className="ai-usage__track">
                <div className="ai-usage__fill" />
              </div>
              <span className="text-caption">Resets on Nov 1</span>
            </div>

            <div className="ai-saved">
              <button className="ai-panel__toggle" onClick={() => setSavedOpen(o => !o)}>
                <span className="text-h3">Saved hints</span>
                <span className="ai-panel__count text-caption">{savedHints.length}</span>
                <svg className={`ai-panel__chevron${savedOpen ? ' ai-panel__chevron--open' : ''}`} width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6l4 4 4-4" stroke="#f5f5f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <h3 className="text-h3 ai-panel__title">Saved hints</h3>
              <div className={`ai-saved__list${savedOpen ? '' : ' ai-saved__list--closed'}`}>
                {(savedShowAll ? savedHints : savedHints.slice(0, 3)).map(h => (
                  <div key={h.title} className="ai-saved__item">
                    <span className="text-button">{h.title}</span>
                    <span className="text-caption">{h.date}</span>
                  </div>
                ))}
                {savedOpen && !savedShowAll && (
                  <button className="ai-saved__show-all text-button" onClick={() => setSavedShowAll(true)}>
                    Show all {savedHints.length}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
