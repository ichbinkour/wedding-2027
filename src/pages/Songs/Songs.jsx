import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Songs.css';

const SONGS_STORAGE_KEY = 'wedding-2027-local-songs-v1';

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
    const songs = Array.isArray(storedData.songs)
      ? storedData.songs.map((song) => {
        const existingId = song.id === null || song.id === undefined ? '' : String(song.id).trim();
        let id = existingId;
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
      })
      : [];

    return {
      songs,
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
  const [formData, setFormData] = useState({
    songTitle: '',
    artist: '',
    submittedBy: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const { songs, likedSongs, dislikedSongs } = storedData;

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
        ...updatedData,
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

  const handleSubmit = (e) => {
    e.preventDefault();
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

    const createdSong = {
      id: createSongId(),
      title: formData.songTitle,
      artist: formData.artist,
      submittedBy: formData.submittedBy.trim(),
      likes: 0,
      dislikes: 0,
    };
    const updatedData = {
      ...storedData,
      songs: [createdSong, ...songs],
    };

    if (saveStoredData(updatedData, true)) {
      setFormData({ songTitle: '', artist: '', submittedBy: '' });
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

          <button type="submit" className="button-updated">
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
