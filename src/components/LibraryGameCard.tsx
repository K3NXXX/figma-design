import { Link } from 'react-router-dom';
import type { LibraryGame } from '../data';
import './LibraryGameCard.css';

interface Props {
  game: LibraryGame;
}

export function LibraryGameCard({ game }: Props) {
  return (
    <Link to="/game" className="lib-card lib-card--link">
      <div className="lib-card__cover">
        <img className="lib-card__image" src={game.image} alt={game.title} />
        <span className="lib-card__badge text-caption">{game.status}</span>
      </div>
      <h3 className="lib-card__title text-h3">{game.title}</h3>
      <p className="lib-card__meta text-caption">{game.meta}</p>
      <div className="lib-card__progress-track">
        {game.progress > 0 && (
          <div
            className={`lib-card__progress-fill lib-card__progress-fill--${game.status.toLowerCase()}`}
            style={{ width: `${game.progress}%` }}
          />
        )}
      </div>
    </Link>
  );
}
