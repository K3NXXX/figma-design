import { useState } from 'react';
import {
  storeFeatured,
  storeOffers,
  storeCollections,
  storeNewReleases,
} from '../data';
import '../components/Page.css';
import './StorePage.css';

type StoreTab = 'Discover' | 'Browse' | 'Top sellers' | 'New releases';

export function StorePage() {
  const [activeTab, setActiveTab] = useState<StoreTab>('Discover');

  return (
    <main className="page-main store-main">
      <div className="container">
        <h1 className="text-h1 store-title">Store</h1>

        <div className="store-controls">
          <div className="store-tabs-main">
            {(['Discover', 'Browse', 'Top sellers'] as StoreTab[]).map(tab => (
              <button
                key={tab}
                className={`store-tab text-button${activeTab === tab ? ' store-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            className={`store-tab text-button${activeTab === 'New releases' ? ' store-tab--active' : ''}`}
            onClick={() => setActiveTab('New releases')}
          >
            New releases
          </button>
          <select className="store-filter store-filter--genre text-button" aria-label="Genre">
            <option value="">Genre</option>
            <option>Action</option>
            <option>RPG</option>
            <option>Puzzle</option>
            <option>Simulation</option>
          </select>
          <select className="store-filter store-filter--price text-button" aria-label="Price">
            <option value="">Price</option>
            <option>Free</option>
            <option>Under €10</option>
            <option>Under €20</option>
            <option>Under €40</option>
          </select>
        </div>

        <div className="store-hero">
          <picture>
            <source media="(max-width: 768px)" srcSet={storeFeatured.imageMobile} />
            <img className="store-hero__bg" src={storeFeatured.image} alt={storeFeatured.title} />
          </picture>
          <div className="store-hero__overlay" />
          <div className="store-hero__content">
            <span className="store-hero__eyebrow text-caption">FEATURED GAME</span>
            <h2 className="store-hero__game-title text-h1">{storeFeatured.title}</h2>
            <p className="store-hero__meta">{storeFeatured.genre} · {storeFeatured.status}</p>
            <div className="store-hero__price-row">
              <span className="store-hero__price text-h3">{storeFeatured.price}</span>
              <span style={{marginLeft: "5px"}} className="store-discount text-caption">{storeFeatured.discount}</span>
            </div>
            <div className="store-hero__btns">
              <button className="store-hero__buy text-button">Buy now</button>
              <button className="store-hero__wishlist text-button">Add to wishlist</button>
            </div>
          </div>
        </div>

        <section className="store-section">
          <h2 className="store-section__label text-h2">Special offers</h2>
          <div className="store-cards-grid">
            {storeOffers.map(game => (
              <div key={game.id} className="store-offer-card">
                <div className="store-card__img-wrap">
                  <img className="store-card__img" src={game.image} alt={game.title} />
                </div>
                <div className="store-card__body">
                  <span className="store-card__type text-caption">Base Game</span>
                  <span className="store-card__title text-h3">{game.title}</span>
                  <div className="store-card__price-row">
                    <span className="store-discount text-caption">{game.discount}</span>
                    <span className="store-card__old-price text-caption">{game.originalPrice}</span>
                    <span className="store-card__new-price text-button">{game.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="store-section">
          <h2 className="store-section__label text-h2">Curated collections</h2>
          <div className="store-colls-grid">
            {storeCollections.map(col => (
              <div key={col.id} className="store-coll-card">
                <img className="store-coll-card__bg" src={col.image} alt={col.name} />
                <div className="store-coll-card__overlay" />
                <div className="store-coll-card__content">
                  <span className="store-coll-card__name text-h3">{col.name}</span>
                  <span className="store-coll-card__count text-caption">{col.count} games</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="store-section">
          <h2 className="store-section__label text-h2">New releases</h2>
          <div className="store-cards-grid">
            {storeNewReleases.map(game => (
              <div key={game.id} className="store-new-card">
                <div className="store-card__img-wrap store-card__img-wrap--new">
                  <img className="store-card__img" src={game.image} alt={game.title} />
                </div>
                <div className="store-card__body">
                  <span className="store-card__title text-h3">{game.title}</span>
                  <span className="store-card__type text-caption">{game.genre}</span>
                  <span className="store-card__new-price text-button">{game.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
