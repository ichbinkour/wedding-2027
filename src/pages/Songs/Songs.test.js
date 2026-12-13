import { act, fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import i18n from '../../i18n';
import Songs from './Songs';

jest.mock('axios');

const addSong = () => {
  fireEvent.change(screen.getByLabelText(i18n.t('songTitle')), { target: { value: 'Our song' } });
  fireEvent.change(screen.getByLabelText(i18n.t('artist')), { target: { value: 'The band' } });
  fireEvent.change(screen.getByLabelText(i18n.t('yourName')), { target: { value: 'Alex' } });
  fireEvent.click(screen.getByRole('button', { name: i18n.t('submit') }));
};

const submitSong = async () => act(async () => {
  addSong();
  await Promise.resolve();
  await Promise.resolve();
});

const settleSongsRequest = async () => act(async () => {
  await Promise.resolve();
  await Promise.resolve();
});

beforeEach(async () => {
  await act(async () => {
    await i18n.changeLanguage('en');
  });
  localStorage.clear();
  jest.useFakeTimers();
  axios.get.mockReset();
  axios.post.mockReset();
  axios.get.mockResolvedValue({ data: { songs: [] } });
  axios.post.mockResolvedValue({
    data: {
      song: {
        id: 'database-song-id',
        title: 'Our song',
        artist: 'The band',
        submittedBy: 'Alex',
        likes: 0,
        dislikes: 0,
      },
    },
  });
});

afterEach(() => {
  jest.useRealTimers();
  jest.clearAllMocks();
});

test('saves song suggestions through the API and stores votes in this browser', async () => {
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: axios.post.mock.calls.length
        ? [{
          id: 'database-song-id',
          title: 'Our song',
          artist: 'The band',
          submittedBy: 'Alex',
          likes: 1,
          dislikes: 0,
        }]
        : [],
    },
  }));
  const { container, unmount } = render(<Songs />);

  await submitSong();
  expect(axios.post).toHaveBeenCalledWith('http://127.0.0.1:3000/api/song-requests', {
    title: 'Our song',
    artist: 'The band',
    submittedBy: 'Alex',
  });
  expect(screen.getByText('Suggested by Alex')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Like Our song' }));

  expect(container.querySelector('.song-likes')).toHaveTextContent('1');
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1'))).toMatchObject({
    likedSongs: [expect.any(String)],
    dislikedSongs: [],
  });
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1')).likedSongs)
    .toContain('database-song-id');

  unmount();
  const reloaded = render(<Songs />);

  await settleSongsRequest();
  expect(screen.getByText('Our song')).toBeInTheDocument();
  expect(screen.getByText('Suggested by Alex')).toBeInTheDocument();
  expect(reloaded.container.querySelector('.song-likes')).toHaveTextContent('1');
  expect(screen.getByRole('button', { name: 'Like Our song' })).toHaveAttribute('aria-pressed', 'true');
});

test('shows an error and does not add a song when the API fails', async () => {
  const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  axios.post.mockRejectedValue({ response: { status: 500 } });
  render(<Songs />);

  await submitSong();

  expect(screen.getByText('The data could not be saved.')).toBeInTheDocument();
  expect(screen.queryByText('Suggested by Alex')).not.toBeInTheDocument();
  consoleErrorSpy.mockRestore();
});

test('keeps song rows in place and applies votes to only the selected song', async () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [
      { id: 'alpha-id', title: 'Alpha', artist: 'Band A', likes: 0, dislikes: 0 },
      { id: 'beta-id', title: 'Beta', artist: 'Band B', likes: 0, dislikes: 0 },
    ],
    likedSongs: [],
    dislikedSongs: [],
  }));
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: [
        { id: 'alpha-id', title: 'Alpha', artist: 'Band A', likes: 0, dislikes: 0 },
        { id: 'beta-id', title: 'Beta', artist: 'Band B', likes: 0, dislikes: 0 },
      ],
    },
  }));
  const { container } = render(<Songs />);

  await settleSongsRequest();
  console.log('GET calls', axios.get.mock.calls.length, axios.get.mock.results.map((result) => result.type));
  expect(screen.getByText('Beta')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Like Beta' }));

  const songRows = [...container.querySelectorAll('.song-item')];
  expect(songRows.map((row) => row.querySelector('.song-title').textContent))
    .toEqual(['Alpha - Band A', 'Beta - Band B']);
  expect(songRows.map((row) => row.querySelector('.song-likes').textContent))
    .toEqual(['0', '1']);

  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1'))).toMatchObject({
    likedSongs: ['beta-id'],
    dislikedSongs: [],
  });
});

test('does not add a song when its title and artist match after normalization', async () => {
  await act(async () => {
    await i18n.changeLanguage('fr');
  });
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [{ id: 'existing-id', title: 'Déjà vu!', artist: 'Beyoncé', likes: 0, dislikes: 0 }],
    likedSongs: [],
    dislikedSongs: [],
  }));
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: [{ id: 'existing-id', title: 'Déjà vu!', artist: 'Beyoncé', likes: 0, dislikes: 0 }],
    },
  }));
  render(<Songs />);

  await settleSongsRequest();
  expect(screen.getByText('Déjà vu!')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(i18n.t('songTitle')), { target: { value: 'deja vu' } });
  fireEvent.change(screen.getByLabelText(i18n.t('artist')), { target: { value: 'BEYONCE' } });
  fireEvent.click(screen.getByRole('button', { name: i18n.t('submit') }));

  expect(screen.getByText('Cette chanson a déjà été suggérée.')).toBeInTheDocument();
  expect(axios.post).not.toHaveBeenCalled();
});

test('allows a matching title when the artist is different', async () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [{ id: 'existing-id', title: 'Our song', artist: 'Another band', likes: 0, dislikes: 0 }],
    likedSongs: [],
    dislikedSongs: [],
  }));
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: [{ id: 'existing-id', title: 'Our song', artist: 'Another band', likes: 0, dislikes: 0 }],
    },
  }));
  render(<Songs />);

  await settleSongsRequest();
  expect(screen.getByText('Our song')).toBeInTheDocument();
  await submitSong();

  expect(axios.post).toHaveBeenCalledWith('http://127.0.0.1:3000/api/song-requests', {
    title: 'Our song',
    artist: 'The band',
    submittedBy: 'Alex',
  });
});

test('offers bulk deletion without an individual delete button', async () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [
      { id: 'song-to-delete', title: 'Our song', artist: 'The band', likes: 1, dislikes: 0 },
      { id: 'song-to-keep', title: 'Another song', artist: 'Another band', likes: 0, dislikes: 0 },
    ],
    likedSongs: ['song-to-delete'],
    dislikedSongs: [],
  }));
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: [
        { id: 'song-to-delete', title: 'Our song', artist: 'The band', likes: 1, dislikes: 0 },
        { id: 'song-to-keep', title: 'Another song', artist: 'Another band', likes: 0, dislikes: 0 },
      ],
    },
  }));
  render(<Songs />);

  await settleSongsRequest();
  expect(screen.getByText('Our song')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Delete Our song' })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Delete all' })).toBeInTheDocument();
  expect(screen.getByText('Our song')).toBeInTheDocument();
  expect(screen.getByText('Another song')).toBeInTheDocument();
});

test('deletes all songs and clears all saved reactions after confirmation', async () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [
      { id: 'song-one', title: 'First song', artist: 'Band One', likes: 1, dislikes: 0 },
      { id: 'song-two', title: 'Second song', artist: 'Band Two', likes: 0, dislikes: 1 },
    ],
    likedSongs: ['song-one'],
    dislikedSongs: ['song-two'],
  }));
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: [
        { id: 'song-one', title: 'First song', artist: 'Band One', likes: 1, dislikes: 0 },
        { id: 'song-two', title: 'Second song', artist: 'Band Two', likes: 0, dislikes: 1 },
      ],
    },
  }));
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Songs />);

  await settleSongsRequest();
  expect(screen.getByText('First song')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Delete all' }));

  expect(confirmSpy).toHaveBeenCalled();
  expect(screen.queryByText('First song')).not.toBeInTheDocument();
  expect(screen.queryByText('Second song')).not.toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1'))).toMatchObject({
    likedSongs: [],
    dislikedSongs: [],
  });
  confirmSpy.mockRestore();
});

test('keeps songs when deleting all is canceled', async () => {
  await act(async () => {
    await i18n.changeLanguage('fr');
  });
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [{ id: 'song-one', title: 'First song', artist: 'Band One', likes: 0, dislikes: 0 }],
    likedSongs: [],
    dislikedSongs: [],
  }));
  axios.get.mockImplementation(() => Promise.resolve({
    data: {
      songs: [{ id: 'song-one', title: 'First song', artist: 'Band One', likes: 0, dislikes: 0 }],
    },
  }));
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(false);
  render(<Songs />);

  await settleSongsRequest();
  expect(screen.getByText('First song')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Tout supprimer' }));

  expect(screen.getByText('First song')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1')).songs).toHaveLength(1);
  confirmSpy.mockRestore();
});
