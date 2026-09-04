import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Home from './pages/Home';
import Details from './pages/Details/Details';
import Location from './pages/Location/Location';
import Faq from './pages/Faq/Faq';
import Timeline from './pages/Timeline/Timeline';
import Registry from './pages/Registry';
import Songs from './pages/Songs/Songs';

const translations = {
  fr: {
    home: 'Accueil',
    location: 'Où',
    locationTitle: 'Le lieu',
    ceremony: 'Cérémonie et réception',
    address: 'Adresse',
    directions: 'Itinéraire',
    openMaps: 'Ouvrir dans Google Maps',
    locationNote: 'Les informations pratiques seront bientôt disponibles.',
    whattodo: 'Que faire',
    timeline: 'Programme',
    timelineTitle: 'Le déroulement de la journée',
    faq: 'FAQ',
    faqTitle: 'Questions fréquentes',
    languageToggle: 'EN',
    heroTitle: 'Bethany & Valentin',
    songs: 'Chansons',
    suggestSong: 'Suggérez une chanson',
    suggestSongTitle: 'Suggérez une chanson / Suggest a Song',
    songTitle: 'Titre de la chanson',
    artist: 'Artiste',
    yourName: 'Votre nom (optionnel)',
    submit: 'Soumettre',
    thankYouSuggestion: 'Merci pour votre suggestion!',
    ourPlaylist: 'Vos suggestions',
    date: 'Date',
    receivedSuggestions: 'Suggestions reçues',
    from: 'De',
    suggestedOn: 'Suggéré le',
  },
  en: {
    home: 'Home',
    location: 'Location',
    locationTitle: 'The venue',
    ceremony: 'Ceremony and reception',
    address: 'Address',
    directions: 'Directions',
    openMaps: 'Open in Google Maps',
    locationNote: 'Practical information will be available soon.',
    whattodo: 'What to do',
    timeline: 'Timeline',
    timelineTitle: 'The wedding day',
    faq: 'FAQ',
    faqTitle: 'Frequently asked questions',
    languageToggle: 'FR',
    heroTitle: 'Bethany & Valentin',
    songs: 'Songs',
    suggestSong: 'Suggest a Song',
    suggestSongTitle: 'Suggest a Song / Suggérez une chanson',
    songTitle: 'Song Title',
    artist: 'Artist',
    yourName: 'Your Name (optional)',
    submit: 'Submit',
    thankYouSuggestion: 'Thank you for your suggestion!',
    ourPlaylist: 'Your suggestions',
    date: 'Date',
    receivedSuggestions: 'Received Suggestions',
    from: 'From',
    suggestedOn: 'Suggested on',
  },
};

function App() {
  const [language, setLanguage] = useState('fr');
  const labels = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <Router>
      <div className="App">
        <Header language={language} setLanguage={setLanguage} labels={labels} />
        <Routes>
          <Route path="/" element={<Home heroTitle={labels.heroTitle} />} />
          <Route path="/details" element={<Details labels={labels} />} />
          <Route path="/location" element={<Location labels={labels} />} />
          <Route path="/faq" element={<Faq labels={labels} language={language} />} />
          <Route path="/timeline" element={<Timeline labels={labels} language={language} />} />
          <Route path="/registry" element={<Registry labels={labels} />} />
          <Route path="/songs" element={<Songs labels={labels} language={language} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
