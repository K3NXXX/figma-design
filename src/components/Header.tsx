import avatar from '../assets/avatar.png';
import './Header.css';

interface HeaderProps {
  onOpenSidebar: () => void;
}

export function Header({ onOpenSidebar }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header__inner">
        <button className="header__burger" type="button" aria-label="Open navigation menu" onClick={onOpenSidebar}>
          <span className="header__burger-lines" aria-hidden="true" />
        </button>
        <a className="header__logo text-h2" href="/">
          GameOS
        </a>
        <input className="header__search" type="search" placeholder="Search games..." aria-label="Search games" />
        <button className="header__search-icon" type="button" aria-label="Search games">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="7" stroke="#F5F5F7" strokeWidth="2"/>
            <line x1="17.5" y1="17.5" x2="23" y2="23" stroke="#F5F5F7" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <nav className="header__nav" aria-label="Account">
          <a className="header__link text-button" href="/wishlist">
            Wishlist
          </a>
          <a className="header__link text-button" href="/cart">
            Cart
          </a>
        </nav>
        <img className="header__avatar" src={avatar} width={60} height={60} alt="Your profile" />
      </div>
    </header>
  );
}
