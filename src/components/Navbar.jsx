import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { site } from '../data/site';
import './Navbar.css';

const routes = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
];

function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A new route means the mobile menu has served its purpose.
  useEffect(() => setIsOpen(false), [location.pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header className={`nav ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner shell">
        <NavLink to="/" className="nav__brand">
          <span className="nav__mark" aria-hidden="true">
            HN
          </span>
          <span className="nav__brand-text">{site.name}</span>
        </NavLink>

        <nav aria-label="Primary" className={`nav__menu ${isOpen ? 'is-open' : ''}`}>
          <ul className="nav__list">
            {routes.map((route) => (
              <li key={route.to}>
                <NavLink
                  to={route.to}
                  end={route.to === '/'}
                  className={({ isActive }) =>
                    `nav__link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {route.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a className="nav__link nav__link--cta" href={`mailto:${site.email}`}>
                Get in touch
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="nav__burger"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className={`nav__burger-bars ${isOpen ? 'is-open' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
