import type { CSSProperties } from 'react';
import type { RecentGame } from '../data';
import './GameCard.css';

interface GameCardProps {
  game: RecentGame;
  /** Left inset of the card content, taken from the Figma layout. */
  inset: number;
}

export function GameCard({ game, inset }: GameCardProps) {
  return (
    <article className="game-card" style={{ '--inset': `${inset}px` } as CSSProperties}>
      <div className="game-card__cover">
        <img
          className={game.imageShifted ? 'game-card__image game-card__image--shifted' : 'game-card__image'}
          src={game.image}
          alt={`${game.title} cover`}
        />
        <span className="game-card__badge text-caption">{game.progress}%</span>
      </div>
      <h3 className="game-card__title text-h3">{game.title}</h3>
      <p className="game-card__meta text-caption">{game.meta}</p>
      <div
        className="progress game-card__progress"
        role="progressbar"
        aria-label={`${game.title} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={game.progress}
      >
        <div className="progress__fill" style={{ width: `${game.progress}%` }} />
      </div>
      <button className="game-card__button text-button" type="button">
        Continue
      </button>
    </article>
  );
}
