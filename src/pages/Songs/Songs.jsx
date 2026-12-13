import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import './Songs.css';

const SONGS_STORAGE_KEY = 'wedding-2027-local-songs-v1';
const SONG_REQUESTS_API_URL = 'http://127.0.0.1:3001/api/song-requests';

const createSongId = () => window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;

const normalizeSongField = (value) => String(value || '')
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .toLowerCase()
  .replace(/[\p{P}\p{S}\s]/gu, '');

const getStoredSongsData = () => {
  try {
    const storedData = JSON.parse(localStorage.getItem(SONGS_STORAGE_KEY) || '{}');
    const songIds = new Set();
    return {
      songs: [],
      likedSongs: Array.isArray(storedData.likedSongs) ? new Set(storedData.likedSongs.map(String)) : new Set(),
      dislikedSongs: Array.isArray(storedData.dislikedSongs) ? new Set(storedData.dislikedSongs.map(String)) : new Set(),
    };
  } catch (storageError) {
    console.error('Unable to read local song data:', storageError);
    return { songs: [], likedSongs: new Set(), dislikedSongs: new Set() };
  }
};

function Songs() {
  const { t } = useTranslation();
  const [storedData, setStoredData] = useState(getStoredSongsData);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    songTitle: '',
    artist: '',
    submittedBy: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const { songs, likedSongs, dislikedSongs } = storedData;

  useEffect(() => {
    const controller = new AbortController();

    const fetchSongs = async () => {
      try {
        const response = await axios.get(SONG_REQUESTS_API_URL, { signal: controller.signal });
        const data = response.data;
        const fetchedSongs = Array.isArray(data) ? data : data.songs;
        const songIds = new Set();
        const normalizedSongs = (Array.isArray(fetchedSongs) ? fetchedSongs : []).map((song) => {
          const existingId = song.id ?? song._id;
          let id = existingId === null || existingId === undefined ? '' : String(existingId).trim();
          if (!id || songIds.has(id)) {
            const baseId = createSongId();
            id = baseId;
            let suffix = 1;
            while (songIds.has(id)) {
              id = `${baseId}-${suffix}`;
              suffix += 1;
            }
          }
          songIds.add(id);
          return { ...song, id };
        });

        setStoredData((previousData) => ({ ...previousData, songs: normalizedSongs }));
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Unable to fetch songs:', error);
          setSubmitError(t('songsPage.saveError'));
        }
      }
    };

    fetchSongs();
    return () => controller.abort();
  }, [t]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const saveStoredData = (updatedData, successMessage) => {
    try {
      localStorage.setItem(SONGS_STORAGE_KEY, JSON.stringify({
        likedSongs: [...updatedData.likedSongs],
        dislikedSongs: [...updatedData.dislikedSongs],
      }));
      setStoredData(updatedData);
      setSubmitError('');
      if (successMessage) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
      }
      return true;
    } catch (storageError) {
      console.error('Unable to save local song data:', storageError);
      setSubmitError(t('songsPage.saveError'));
      return false;
    }
  };

  const handleReaction = (song, reaction) => {
    const songIdentifier = String(song.id);
    const previousReaction = likedSongs.has(songIdentifier)
      ? 'like'
      : dislikedSongs.has(songIdentifier)
        ? 'dislike'
        : null;
    const nextReaction = previousReaction === reaction ? null : reaction;
    const updatedLikedSongs = new Set(likedSongs);
    const updatedDislikedSongs = new Set(dislikedSongs);

    if (nextReaction === 'like') updatedLikedSongs.add(songIdentifier);
    else updatedLikedSongs.delete(songIdentifier);
    if (nextReaction === 'dislike') updatedDislikedSongs.add(songIdentifier);
    else updatedDislikedSongs.delete(songIdentifier);

    const updatedSongs = songs.map((currentSong) => {
      if (String(currentSong.id) !== songIdentifier) return currentSong;

      return {
        ...currentSong,
        likes: Math.max(0, (Number(currentSong.likes) || 0)
          + (nextReaction === 'like' ? 1 : 0)
          - (previousReaction === 'like' ? 1 : 0)),
        dislikes: Math.max(0, (Number(currentSong.dislikes) || 0)
          + (nextReaction === 'dislike' ? 1 : 0)
          - (previousReaction === 'dislike' ? 1 : 0)),
      };
    });

    saveStoredData({
      songs: updatedSongs,
      likedSongs: updatedLikedSongs,
      dislikedSongs: updatedDislikedSongs,
    });
  };

  const handleDeleteAllSongs = () => {
    const confirmed = window.confirm(t('songsPage.deleteAllConfirmation'));
    if (!confirmed) return;

    saveStoredData({
      songs: [],
      likedSongs: new Set(),
      dislikedSongs: new Set(),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const normalizedTitle = normalizeSongField(formData.songTitle);
    const normalizedArtist = normalizeSongField(formData.artist);
    const alreadySuggested = songs.some((song) => (
      normalizeSongField(song.title) === normalizedTitle
      && normalizeSongField(song.artist) === normalizedArtist
    ));
    
    if (alreadySuggested) {
      setSubmitError(t('songsPage.duplicateError'));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(SONG_REQUESTS_API_URL, {
        title: normalizedTitle,
        artist: normalizedArtist,
        submittedBy: formData.submittedBy.trim(),
      });

      const { song } = response.data;
      const createdSong = {
        ...song,
        id: song.id || createSongId(),
      };
      const updatedData = {
        ...storedData,
        songs: [createdSong, ...songs],
      };

      if (saveStoredData(updatedData, true)) {
        setFormData({ songTitle: '', artist: '', submittedBy: '' });
      }
    } catch (error) {
      if (error.response?.status === 409) {
        setSubmitError(t('songsPage.duplicateError'));
        return;
      }
      console.error('Unable to submit song suggestion:', error);
      setSubmitError(t('songsPage.saveError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-songs container py-5">
      <header className="songs-heading">
        <h1>{t('suggestSong')}</h1>
        <p className="page-intro">{t('songIntro')}</p>
      </header>

      <div className="suggestion-form mb-5">
        {submitted && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {t('thankYouSuggestion')}
          </div>
        )}
        {submitError && <div className="alert alert-danger">{submitError}</div>}
        <form onSubmit={handleSubmit} className="needs-validation">
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="songTitle" className="form-label">
                {t('songTitle')}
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
                {t('artist')}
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
              {t('yourName')}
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

          <button type="submit" className="button-updated" disabled={isSubmitting}>
            {t('submit')}
          </button>
        </form>
      </div>

      {songs.length > 0 && (
        <>
          <hr />
          <div className="songs-list-heading mb-4">
            <h3>{t('ourPlaylist')}</h3>
            <button
              type="button"
              className="song-delete-button"
              onClick={handleDeleteAllSongs}
            >
              {t('songsPage.deleteAll')}
            </button>
          </div>
          <div className="songs-list mb-5">
            {songs.map((song) => {
              const songIdentifier = String(song.id);
              const isLiked = likedSongs.has(songIdentifier);
              const isDisliked = dislikedSongs.has(songIdentifier);
              const submittedBy = song.submittedBy || song.fromWho;

              return (
                <div key={songIdentifier} className="song-item card mb-3">
                  <div className="card-body">
                    <div className="card-text">
                      <p className="song-title">
                        <strong>{song.title}</strong> - {song.artist}
                      </p>
                      {submittedBy && (
                        <span className="song-submitter">
                          {t('songsPage.suggestedBy', { name: submittedBy })}
                        </span>
                      )}
                    </div>
                    <div className="song-meta">
                      <div className="song-vote">
                        <span className="song-likes">{Number(song.likes) || 0}</span>
                        <button
                          type="button"
                          className={`song-like-button${isLiked ? ' is-selected' : ''}`}
                          aria-label={t('songsPage.like', { song: song.title })}
                          aria-pressed={isLiked}
                          onClick={() => handleReaction(song, 'like')}
                        >
                          👍
                        </button>
                      </div>
                      <div className="song-vote">
                        <span className="song-dislikes">{Number(song.dislikes) || 0}</span>
                        <button
                          type="button"
                          className={`song-like-button song-dislike-button${isDisliked ? ' is-selected' : ''}`}
                          aria-label={t('songsPage.dislike', { song: song.title })}
                          aria-pressed={isDisliked}
                          onClick={() => handleReaction(song, 'dislike')}
                        >
                          👎
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}

export default Songs;
