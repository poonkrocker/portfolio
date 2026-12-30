import { useState } from 'react';
import { profile } from '../data/portfolio';
import { CloseIcon, DocumentIcon, MenuIcon } from './Icons';

interface HeaderProps {
  onOpenResume: () => void;
}

const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#architecture', label: 'Approach' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenResume }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <a href="#main-title" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label={`${profile.name} — Back to top`}>
          <span className="brand-mark-square" aria-hidden="true">
            {profile.shortMark}
          </span>
          <span>{profile.name}</span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button type="button" className="nav-resume-btn" onClick={onOpenResume}>
            <DocumentIcon />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile">
          <div className="container">
            <ul className="mobile-drawer-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="mobile-drawer-link" onClick={handleLinkClick}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
