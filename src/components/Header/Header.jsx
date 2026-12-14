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
    { to: '/program', label: t('program') },
    { to: '/location', label: t('location') },
    { to: '/sleep', label: t('whereToSleep') },
    // { to: '/songs', label: t('songs') }, // TODO: Add it back when the songs page is ready
    { to: '/what-to-do', label: t('whattodo') },
    { to: '/questions', label: t('faq') },
  ];

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);
      if (!mobile) setIsMenuOpen(false);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleLanguage = () => i18n.changeLanguage(i18n.resolvedLanguage === 'fr' ? 'en' : 'fr');
  return (
    <header className={`header container-fluid${isMobile && isMenuOpen ? ' header--menu-open' : ''}`}>
      <nav className="nav container d-flex justify-content-center align-items-center">
        {isMobile && (
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="site-navigation"
            aria-label={t('language.navigationMenu')}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="nav-toggle-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        )}

        <ul
          id="site-navigation"
          className={`nav-list${isMobile ? ' nav-list--mobile' : ''}${isMobile && isMenuOpen ? ' is-open' : ''}`}
          aria-hidden={isMobile && !isMenuOpen}
          inert={isMobile && !isMenuOpen}
        >
          {headerLinks.map((link) => (
            <li key={link.to} className="nav-item">
              <NavLink
                to={link.to}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                end={link.to === '/'}
                onClick={() => {
                  if (isMobile) setIsMenuOpen(false);
                }}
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
