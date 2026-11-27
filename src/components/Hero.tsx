import { hero } from '../data';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero__image" src={hero.image} alt="" />
      <div className="hero__shade" />
      <div className="hero__content">
        <p className="hero__eyebrow text-caption">{hero.eyebrow}</p>
        <h2 className="hero__title text-h1" id="hero-title">
          {hero.title}
        </h2>
        <p className="hero__meta text-body">{hero.meta}</p>
        <div className="hero__actions">
          <button className="hero__play text-button" type="button">
            Play
          </button>
          <button className="hero__details text-button" type="button">
            Details
          </button>
        </div>
        <div className="hero__progress">
          <div className="hero__progress-row text-caption">
            <span>{hero.chapter}</span>
            <span>{hero.progress}%</span>
          </div>
          <div
            className="progress progress--hero"
            role="progressbar"
            aria-label={`${hero.chapter}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={hero.progress}
          >
            <div className="progress__fill" style={{ width: `${hero.progress}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
