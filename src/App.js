import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';
import './App.css';
import Header from './components/Header/Header';
import Home from './pages/Home';
import Details from './pages/Details/Details';
import Location from './pages/Location/Location';
import Faq from './pages/Faq/Faq';
import Program from './pages/Program/Program';
import Registry from './pages/Registry';
import Songs from './pages/Songs/Songs';
import WhatToDo from './pages/WhatToDo/WhatToDo';
import WhereToSleep from './pages/WhereToSleep/WhereToSleep';

function App() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || 'fr';

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('wedding-language', language);
  }, [language]);

  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home title="Bethany & Valentin" />} />
          <Route path="/details" element={<Details />} />
          <Route path="/location" element={<Location />} />
          <Route path="/what-to-do" element={<WhatToDo />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/program" element={<Program />} />
          <Route path="/registry" element={<Registry />} />
          <Route path="/songs" element={<Songs />} />
          <Route path="/sleep" element={<WhereToSleep />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
