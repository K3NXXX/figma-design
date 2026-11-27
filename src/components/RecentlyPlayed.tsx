import { recentGames } from '../data';
import { GameCard } from './GameCard';
import './RecentlyPlayed.css';

const INSETS = [25, 30, 36];

export function RecentlyPlayed() {
  return (
    <section aria-labelledby="recent-title">
      <h2 className="text-h2 section-title" id="recent-title">
        Recently played
      </h2>
      <div className="recent-grid">
        {recentGames.map((game, i) => (
          <GameCard key={game.id} game={game} inset={INSETS[i]} />
        ))}
      </div>
    </section>
  );
}
