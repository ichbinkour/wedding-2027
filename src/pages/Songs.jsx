import React, { useEffect, useState } from 'react';
import axios from 'axios';

const STRAPI_BASE_URL = 'http://localhost:1337';
const STRAPI_SONGS_ENDPOINT = `${STRAPI_BASE_URL}/api/songs`;
const TOKEN = "66a74735fccf7e1a084d5d9d0304de8024d9b5be1c67f5b41f5303c559fdcf76603e1cda5b3e37d4b091b6fe54948d4bf7c1b87005a18ea6d2380c0da9ff6ffed6d07bf40b92123609ccb461f5df338ba40392be446028efd2ea6e61d332b567f5b413314b9f41d5ef1aa0fc61cb656e98c63f652352c0804ac4be3b4234aec0";

function Songs({ labels, language }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [formData, setFormData] = useState({
    songTitle: '',
    artist: '',
    submittedBy: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const fetchSongs = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(`${STRAPI_SONGS_ENDPOINT}`, {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });
        const data = response.data.data;
        setSongs(data);
        console.log('Fetched songs:', data);
      } catch (fetchError) {
        console.error('Axios songs error:', fetchError);
        setError(labels.fetchSongsError);
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, [labels.fetchSongsError]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.songTitle && formData.artist) {
      const locale = language === 'fr' ? 'fr-FR' : 'en-US';
      const newSuggestion = {
        id: suggestions.length + 1,
        ...formData,
        submittedAt: new Date().toLocaleDateString(locale),
      };
      setSuggestions((prev) => [newSuggestion, ...prev]);
      setFormData({ songTitle: '', artist: '', submittedBy: '' });
      setSubmitted(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="page-songs container py-5">
      <h1 className="mb-5">🎵 {labels.suggestSong}</h1>

      {/* Suggestion Form */}
      <div className="suggestion-form mb-5">
        {submitted && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {labels.thankYouSuggestion}
          </div>
        )}
        <form onSubmit={handleSubmit} className="needs-validation">
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="songTitle" className="form-label">
                {labels.songTitle}
              </label>
              <input
                type="text"
                className="form-control"
                id="songTitle"
                name="songTitle"
                value={formData.songTitle}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="artist" className="form-label">
                {labels.artist}
              </label>
              <input
                type="text"
                className="form-control"
                id="artist"
                name="artist"
                value={formData.artist}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="submittedBy" className="form-label">
              {labels.yourName}
            </label>
            <input
              type="text"
              className="form-control"
              id="submittedBy"
              name="submittedBy"
              value={formData.submittedBy}
              onChange={handleInputChange}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            {labels.submit}
          </button>
        </form>
      </div>

      <hr />

      {/* Current Playlist */}
      <h3 className="mb-4">{labels.ourPlaylist}</h3>
      {loading && <p>{labels.loadingSongs}</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="songs-list mb-5">
        {songs.length === 0 && !loading && !error ? (
          <div className="alert alert-secondary">{labels.noSongs}</div>
        ) : (
          songs.map((song) => (
            <div key={song.id} className="song-item card mb-3">
              <div className="card-body">
                <h5 className="card-title">{song.title}</h5>
                <p className="card-text">
                  <strong>{labels.artist}:</strong> {song.artist}
                </p>
                <p className="card-text">
                  <small className="text-muted">{labels.date}: {song.date}</small>
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Songs;
