import { useState } from 'react';
import { recommendedGames } from '../data';
import { AddToBacklogButton } from './AddToBacklogButton';
import './Recommended.css';

export function Recommended() {
  const [added, setAdded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(recommendedGames.map((g) => [g.id, g.added])),
  );

  const toggle = (id: string) => setAdded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section aria-labelledby="recommended-title">
      <h2 className="text-h2 section-title" id="recommended-title">
        Recommended for you
      </h2>
      <ul className="recommended-list">
        {recommendedGames.map((game) => (
          <li className="recommended-row" key={game.id}>
            <img className="recommended-row__thumb" src={game.image} width={96} height={66} alt={`${game.title} cover`} />
            <div className="recommended-row__info">
              <h3 className="text-h3">{game.title}</h3>
              <p className="recommended-row__meta text-caption">{game.meta}</p>
            </div>
            <AddToBacklogButton added={added[game.id]} onToggle={() => toggle(game.id)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
