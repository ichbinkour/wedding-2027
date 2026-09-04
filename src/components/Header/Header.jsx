import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header({ language, setLanguage, labels }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  const headerLinks = [
    { to: '/', label: labels.home },
    { to: '/location', label: labels.location },
    { to: '/what-to-do', label: labels.whattodo },
    { to: '/timeline', label: labels.timeline },
    { to: '/songs', label: labels.songs },
    { to: '/faq', label: labels.faq },
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleLanguage = () => setLanguage(language === 'fr' ? 'en' : 'fr');
  const shouldShowMenu = !isMobile || isMenuOpen;

  return (
    <header className="header container-fluid">
      <nav className="nav container d-flex justify-content-center align-items-center">
        {isMobile && (
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
        )}

        <ul
          className={`nav-list d-flex align-items-center justify-content-center gap-4 ${shouldShowMenu ? 'd-flex' : 'd-none'}`}
        >
          {headerLinks.map((link) => (
            <li key={link.to} className="nav-item">
              <NavLink
                to={link.to}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="nav-item">
            <button type="button" className="nav-link btn btn-link" onClick={toggleLanguage}>
              {labels.languageToggle}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
