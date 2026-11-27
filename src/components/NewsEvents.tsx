import { news } from '../data';
import './NewsEvents.css';

export function NewsEvents() {
  return (
    <section aria-labelledby="news-title">
      <h2 className="text-h2 section-title" id="news-title">
        News &amp; events
      </h2>
      <div className="news-grid">
        {news.map((item) => (
          <article className="news-card" key={item.id}>
            <img className="news-card__image" src={item.image} width={140} height={126} alt="" />
            <div className="news-card__body">
              <h3 className="text-h3">{item.title}</h3>
              <p className="news-card__text text-body">{item.text}</p>
              <p className="news-card__meta text-caption">{item.meta}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
