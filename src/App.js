import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Details from './pages/Details';
import Registry from './pages/Registry';
import Songs from './pages/Songs';

const translations = {
  fr: {
    home: 'Accueil',
    ourStory: 'Notre histoire',
    details: 'Détails',
    registry: 'Liste de cadeaux',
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
    ourPlaylist: 'Notre playlist',
    date: 'Date',
    receivedSuggestions: 'Suggestions reçues',
    from: 'De',
    suggestedOn: 'Suggéré le',
  },
  en: {
    home: 'Home',
    ourStory: 'Our Story',
    details: 'Details',
    registry: 'Registry',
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
    ourPlaylist: 'Our Playlist',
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
          <Route path="/story" element={<OurStory labels={labels} />} />
          <Route path="/details" element={<Details labels={labels} />} />
          <Route path="/registry" element={<Registry labels={labels} />} />
          <Route path="/songs" element={<Songs labels={labels} language={language} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
