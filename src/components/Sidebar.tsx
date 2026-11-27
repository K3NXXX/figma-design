import { useEffect } from 'react';
import './Sidebar.css';

const NAV_LINKS = [
  { label: 'Dashboard', href: '/' },
  { label: 'Library', href: '/library' },
  { label: 'Backlog', href: '/backlog' },
  { label: 'Store', href: '/store' },
  { label: 'Game Statistics', href: '/statistics' },
  { label: 'AI Hints', href: '/hints' },
  { label: 'User Profile', href: '/profile' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const current = '/';

  return (
    <>
      <div className={`sidebar-backdrop${open ? ' sidebar-backdrop--visible' : ''}`} onClick={onClose} aria-hidden="true" />
      <nav className={`sidebar${open ? ' sidebar--open' : ''}`} aria-label="Main navigation" aria-hidden={!open}>
        <div className="sidebar__header">
          <span className="sidebar__logo text-h2">GameOS</span>
          <button className="sidebar__close" type="button" onClick={onClose} aria-label="Close navigation menu">×</button>
        </div>
        <div className="sidebar__divider" />
        <ul className="sidebar__list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                className={`sidebar__link text-button${href === current ? ' sidebar__link--active' : ''}`}
                href={href}
                onClick={onClose}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
