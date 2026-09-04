import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { API_TOKEN } from '../../config/api';
import './Songs.css';

const STRAPI_BASE_URL = 'http://localhost:1337';
const STRAPI_SONGS_ENDPOINT = `${STRAPI_BASE_URL}/api/songs`;
const LIKED_SONGS_STORAGE_KEY = 'wedding-2027-liked-songs-v2';
const DISLIKED_SONGS_STORAGE_KEY = 'wedding-2027-disliked-songs-v2';
const SONG_LIKES_STORAGE_KEY = 'wedding-2027-song-likes-v2';
const SONG_DISLIKES_STORAGE_KEY = 'wedding-2027-song-dislikes-v2';

const getStoredSongLikeCounts = () => {
  try {
    const rawCounts = JSON.parse(localStorage.getItem(SONG_LIKES_STORAGE_KEY) || '{}');
    return rawCounts && typeof rawCounts === 'object' ? rawCounts : {};
  } catch (storageError) {
    console.error('Unable to read song like counts:', storageError);
    return {};
  }
};

const getStoredSongDislikeCounts = () => {
  try {
    const rawCounts = JSON.parse(localStorage.getItem(SONG_DISLIKES_STORAGE_KEY) || '{}');
    return rawCounts && typeof rawCounts === 'object' ? rawCounts : {};
  } catch (storageError) {
    console.error('Unable to read song dislike counts:', storageError);
    return {};
  }
};

function Songs({ labels, language }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [likingSongs, setLikingSongs] = useState(new Set());
  const likingSongsRef = useRef(new Set());
  const [likedSongs, setLikedSongs] = useState(() => {
    try {
      return new Set(
        JSON.parse(localStorage.getItem(LIKED_SONGS_STORAGE_KEY) || '[]').map(String),
      );
    } catch (storageError) {
      console.error('Unable to read liked songs:', storageError);
      return new Set();
    }
  });
  const [dislikedSongs, setDislikedSongs] = useState(() => {
    try {
      return new Set(
        JSON.parse(localStorage.getItem(DISLIKED_SONGS_STORAGE_KEY) || '[]').map(String),
      );
    } catch (storageError) {
      console.error('Unable to read disliked songs:', storageError);
      return new Set();
    }
  });
  const [songLikeCounts, setSongLikeCounts] = useState(() => getStoredSongLikeCounts());
  const [songDislikeCounts, setSongDislikeCounts] = useState(() => getStoredSongDislikeCounts());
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

  const handleReaction = async (song, reaction) => {
    const rawSongIdentifier = song.documentId || song.id;
    const songIdentifier = rawSongIdentifier ? String(rawSongIdentifier) : '';
    if (!songIdentifier || likingSongsRef.current.has(songIdentifier)) return;

    const songContent = song.attributes || song;
    const previousReaction = likedSongs.has(songIdentifier)
      ? 'like'
      : dislikedSongs.has(songIdentifier)
        ? 'dislike'
        : null;
    const currentLikes = Number(songLikeCounts[songIdentifier] ?? songContent.likes) || 0;
    const currentDislikes = Number(songDislikeCounts[songIdentifier] ?? songContent.dislikes) || 0;
    const nextReaction = previousReaction === reaction ? null : reaction;
    const nextLikes = currentLikes
      + (nextReaction === 'like' ? 1 : 0)
      - (previousReaction === 'like' ? 1 : 0);
    const nextDislikes = currentDislikes
      + (nextReaction === 'dislike' ? 1 : 0)
      - (previousReaction === 'dislike' ? 1 : 0);

    likingSongsRef.current.add(songIdentifier);
    setLikingSongs((previousLikes) => new Set(previousLikes).add(songIdentifier));

    try {
      const response = await axios.put(
        `${STRAPI_SONGS_ENDPOINT}/${songIdentifier}`,
        { data: { likes: Math.max(0, nextLikes), dislikes: Math.max(0, nextDislikes) } },
        {
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const updatedSong = response.data?.data;
      const savedLikes = Number(updatedSong?.likes ?? nextLikes) || 0;
      const savedDislikes = Number(updatedSong?.dislikes ?? nextDislikes) || 0;
      if (updatedSong) {
        setSongs((previousSongs) => previousSongs.map((currentSong) => (
          String(currentSong.documentId || currentSong.id) === songIdentifier
            ? updatedSong
            : currentSong
        )));
      }

      setLikedSongs((previousLikes) => {
        const updatedLikedSongs = new Set(previousLikes);
        if (nextReaction === 'like') updatedLikedSongs.add(songIdentifier);
        else updatedLikedSongs.delete(songIdentifier);
        localStorage.setItem(LIKED_SONGS_STORAGE_KEY, JSON.stringify([...updatedLikedSongs]));
        return updatedLikedSongs;
      });
      setDislikedSongs((previousDislikes) => {
        const updatedDislikedSongs = new Set(previousDislikes);
        if (nextReaction === 'dislike') updatedDislikedSongs.add(songIdentifier);
        else updatedDislikedSongs.delete(songIdentifier);
        localStorage.setItem(DISLIKED_SONGS_STORAGE_KEY, JSON.stringify([...updatedDislikedSongs]));
        return updatedDislikedSongs;
      });
      setSongLikeCounts((previousCounts) => {
        const updatedCounts = { ...previousCounts, [songIdentifier]: savedLikes };
        localStorage.setItem(SONG_LIKES_STORAGE_KEY, JSON.stringify(updatedCounts));
        return updatedCounts;
      });
      setSongDislikeCounts((previousCounts) => {
        const updatedCounts = { ...previousCounts, [songIdentifier]: savedDislikes };
        localStorage.setItem(SONG_DISLIKES_STORAGE_KEY, JSON.stringify(updatedCounts));
        return updatedCounts;
      });
    } catch (likeError) {
      console.error('Axios song like error:', likeError);
      setSubmitError(language === 'fr' ? 'Le vote n’a pas pu être enregistré.' : 'The vote could not be saved.');
    } finally {
      likingSongsRef.current.delete(songIdentifier);
      setLikingSongs((previousLikes) => {
        const nextLikesSet = new Set(previousLikes);
        nextLikesSet.delete(songIdentifier);
        return nextLikesSet;
      });
    }
  };

  useEffect(() => {
    const fetchSongs = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await axios.get(`${STRAPI_SONGS_ENDPOINT}`, {
          params: {
            sort: 'createdAt:desc',
          },
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await axios.post(
        STRAPI_SONGS_ENDPOINT,
        {
          data: {
            title: formData.songTitle,
            artist: formData.artist,
            fromWho: formData.submittedBy,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const createdSong = response.data?.data;
      if (createdSong) {
        setSongs((prev) => [...prev, createdSong]);
      }
      setFormData({ songTitle: '', artist: '', submittedBy: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (submitRequestError) {
      console.error('Axios song submission error:', submitRequestError);
      setSubmitError(language === 'fr' ? 'La chanson n’a pas pu être envoyée.' : 'The song could not be submitted.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-songs container py-5">
      <header className="songs-heading">
        <h1>{labels.suggestSong}</h1>
      </header>

      {/* Suggestion Form */}
      <div className="suggestion-form mb-5">
        {submitted && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {labels.thankYouSuggestion}
          </div>
        )}
        {submitError && <div className="alert alert-danger">{submitError}</div>}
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

          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? '...' : labels.submit}
          </button>
        </form>
      </div>

      {(songs.length > 0 || loading || error) && (
        <>
          <hr />
          {/* Current Playlist */}
          <h3 className="mb-4">{labels.ourPlaylist}</h3>
          {loading && <p>{labels.loadingSongs}</p>}
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="songs-list mb-5">
            {songs.length === 0 && !loading && !error ? (
              <div className="alert alert-secondary">{labels.noSongs}</div>
            ) : (
              [...songs]
                .sort((songA, songB) => {
                  const contentA = songA.attributes || songA;
                  const contentB = songB.attributes || songB;
                  const identifierA = String(songA.documentId || songA.id || '');
                  const identifierB = String(songB.documentId || songB.id || '');
                  const persistedLikesA = Number(songLikeCounts[identifierA] ?? 0);
                  const persistedLikesB = Number(songLikeCounts[identifierB] ?? 0);
                  const likesA = likedSongs.has(identifierA) && persistedLikesA > 0
                    ? persistedLikesA
                    : Number(contentA.likes) || 0;
                  const likesB = likedSongs.has(identifierB) && persistedLikesB > 0
                    ? persistedLikesB
                    : Number(contentB.likes) || 0;

                  return likesB - likesA || (contentA.title || '').localeCompare(contentB.title || '', language);
                })
                .map((song) => {
                const rawSongIdentifier = song.documentId || song.id;
                const songIdentifier = rawSongIdentifier ? String(rawSongIdentifier) : '';
                const songContent = song.attributes || song;
                const baseLikes = Number(songContent.likes) || 0;
                const persistedLikes = Number(songLikeCounts[songIdentifier] ?? 0);
                const likes = likedSongs.has(songIdentifier) && persistedLikes > 0 ? persistedLikes : baseLikes;
                const baseDislikes = Number(songContent.dislikes) || 0;
                const persistedDislikes = Number(songDislikeCounts[songIdentifier] ?? 0);
                const dislikes = dislikedSongs.has(songIdentifier) && persistedDislikes > 0
                  ? persistedDislikes
                  : baseDislikes;
                const isLiked = likedSongs.has(songIdentifier) && !dislikedSongs.has(songIdentifier);
                const isDisliked = dislikedSongs.has(songIdentifier) && !likedSongs.has(songIdentifier);

                return (
                  <div key={songIdentifier} className="song-item card mb-3">
                    <div className="card-body">
                      <p className="card-text">
                        <strong>{songContent.title}</strong> - {songContent.artist}
                      </p>
                      <div className="song-meta">
                        <span className="song-likes">{likes}</span>
                        <button
                          type="button"
                          className={`song-like-button${isLiked ? ' is-selected' : ''}`}
                          aria-label={`${language === 'fr' ? 'J’aime' : 'Like'} ${songContent.title}`}
                          aria-pressed={isLiked}
                          disabled={likingSongs.has(songIdentifier)}
                          onClick={() => handleReaction(song, 'like')}
                        >
                          👍
                        </button>
                        <span className="song-dislikes">{dislikes}</span>
                        <button
                          type="button"
                          className={`song-like-button song-dislike-button${isDisliked ? ' is-selected' : ''}`}
                          aria-label={`${language === 'fr' ? 'Je n’aime pas' : 'Dislike'} ${songContent.title}`}
                          aria-pressed={isDisliked}
                          disabled={likingSongs.has(songIdentifier)}
                          onClick={() => handleReaction(song, 'dislike')}
                        >
                          👎
                        </button>
                      </div>
                    </div>
                  </div>
                );
                })
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default Songs;
