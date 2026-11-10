import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Header.css';

function Header() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  const headerLinks = [
    { to: '/', label: t('home') },
    { to: '/location', label: t('location') },
    { to: '/what-to-do', label: t('whattodo') },
    { to: '/program', label: t('program') },
    { to: '/songs', label: t('songs') },
    { to: '/sleep', label: t('whereToSleep') },
    { to: '/faq', label: t('faq') },
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleLanguage = () => i18n.changeLanguage(i18n.resolvedLanguage === 'fr' ? 'en' : 'fr');
  const shouldShowMenu = !isMobile || isMenuOpen;

  return (
    <header className="header container-fluid">
      <nav className="nav container d-flex justify-content-center align-items-center">
        {isMobile && (
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isMenuOpen}
            aria-label={t('language.navigationMenu')}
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
                <span className="nav-link-text">{link.label}</span>
              </NavLink>
            </li>
          ))}
          <li className="nav-item">
            <button type="button" className="nav-link btn btn-link" onClick={toggleLanguage}>
              {t('languageToggle')}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
