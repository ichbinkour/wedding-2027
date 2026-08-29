import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

import axios from 'axios';

function Header({ language, setLanguage, labels }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleLanguage = () => setLanguage(language === 'fr' ? 'en' : 'fr');
  let headersList = [];
  
  axios.get('http://localhost:1337/api/sections', {
    headers: {
      Authorization: 'Bearer c03b7b8e1ef917ad90a7662faede355abd93e3457dba67f09d7b5bf4e7fb1b33e2954122b27b5b2ef367cf3396a69684132631e6878630f7ed65dae26263e88cc87b802c8d0cdf779a5f1b1c7354a51b53c3f9613e88b8daa021fec665aafa17b90470d16cbcfbbda21f8219167b22ecd3580b572452cde632efb8129ba9f225',
    }
  }).then(response => {
    headersList = response.data.data;
  }).catch(error => {
    console.error('Error fetching sections:', error);
  });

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
          <li className="nav-item"><Link to="/" className="nav-link">{labels.home}</Link></li>
          <li className="nav-item"><Link to="/story" className="nav-link">{labels.ourStory}</Link></li>
          <li className="nav-item"><Link to="/details" className="nav-link">{labels.details}</Link></li>
          <li className="nav-item"><Link to="/registry" className="nav-link">{labels.registry}</Link></li>
          <li className="nav-item"><Link to="/songs" className="nav-link">{labels.songs}</Link></li>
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
