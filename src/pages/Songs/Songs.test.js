import { act, fireEvent, render, screen } from '@testing-library/react';
import i18n from '../../i18n';
import Songs from './Songs';

const addSong = () => {
  fireEvent.change(screen.getByLabelText(i18n.t('songTitle')), { target: { value: 'Our song' } });
  fireEvent.change(screen.getByLabelText(i18n.t('artist')), { target: { value: 'The band' } });
  fireEvent.change(screen.getByLabelText(i18n.t('yourName')), { target: { value: 'Alex' } });
  fireEvent.click(screen.getByRole('button', { name: i18n.t('submit') }));
};

beforeEach(async () => {
  await act(async () => {
    await i18n.changeLanguage('en');
  });
  localStorage.clear();
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test('stores song suggestions and votes in this browser', () => {
  const { container, unmount } = render(<Songs />);

  addSong();
  fireEvent.click(screen.getByRole('button', { name: 'Like Our song' }));

  expect(container.querySelector('.song-likes')).toHaveTextContent('1');
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1'))).toMatchObject({
    songs: [{ title: 'Our song', artist: 'The band', submittedBy: 'Alex', likes: 1 }],
    likedSongs: [expect.any(String)],
  });

  unmount();
  const reloaded = render(<Songs />);

  expect(screen.getByText('Our song')).toBeInTheDocument();
  expect(screen.getByText('Suggested by Alex')).toBeInTheDocument();
  expect(reloaded.container.querySelector('.song-likes')).toHaveTextContent('1');
  expect(screen.getByRole('button', { name: 'Like Our song' })).toHaveAttribute('aria-pressed', 'true');
});

test('keeps song rows in place and applies votes to only the selected song', () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [
      { id: 'legacy-id', title: 'Alpha', artist: 'Band A', likes: 0, dislikes: 0 },
      { id: 'legacy-id', title: 'Beta', artist: 'Band B', likes: 0, dislikes: 0 },
    ],
    likedSongs: [],
    dislikedSongs: [],
  }));
  const { container } = render(<Songs />);

  fireEvent.click(screen.getByRole('button', { name: 'Like Beta' }));

  const songRows = [...container.querySelectorAll('.song-item')];
  expect(songRows.map((row) => row.querySelector('.song-title').textContent))
    .toEqual(['Alpha - Band A', 'Beta - Band B']);
  expect(songRows.map((row) => row.querySelector('.song-likes').textContent))
    .toEqual(['0', '1']);

  const storedSongs = JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1')).songs;
  expect(new Set(storedSongs.map((song) => song.id)).size).toBe(2);
  expect(storedSongs.map((song) => song.likes)).toEqual([0, 1]);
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
  render(<Songs />);

  fireEvent.change(screen.getByLabelText(i18n.t('songTitle')), { target: { value: 'deja vu' } });
  fireEvent.change(screen.getByLabelText(i18n.t('artist')), { target: { value: 'BEYONCE' } });
  fireEvent.click(screen.getByRole('button', { name: i18n.t('submit') }));

  expect(screen.getByText('Cette chanson a déjà été suggérée.')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1')).songs).toHaveLength(1);
});

test('allows a matching title when the artist is different', () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [{ id: 'existing-id', title: 'Our song', artist: 'Another band', likes: 0, dislikes: 0 }],
    likedSongs: [],
    dislikedSongs: [],
  }));
  render(<Songs />);

  addSong();

  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1')).songs).toHaveLength(2);
});

test('offers bulk deletion without an individual delete button', () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [
      { id: 'song-to-delete', title: 'Our song', artist: 'The band', likes: 1, dislikes: 0 },
      { id: 'song-to-keep', title: 'Another song', artist: 'Another band', likes: 0, dislikes: 0 },
    ],
    likedSongs: ['song-to-delete'],
    dislikedSongs: [],
  }));
  render(<Songs />);

  expect(screen.queryByRole('button', { name: 'Delete Our song' })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Delete all' })).toBeInTheDocument();
  expect(screen.getByText('Our song')).toBeInTheDocument();
  expect(screen.getByText('Another song')).toBeInTheDocument();
});

test('deletes all songs and clears all saved reactions after confirmation', () => {
  localStorage.setItem('wedding-2027-local-songs-v1', JSON.stringify({
    songs: [
      { id: 'song-one', title: 'First song', artist: 'Band One', likes: 1, dislikes: 0 },
      { id: 'song-two', title: 'Second song', artist: 'Band Two', likes: 0, dislikes: 1 },
    ],
    likedSongs: ['song-one'],
    dislikedSongs: ['song-two'],
  }));
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  render(<Songs />);

  fireEvent.click(screen.getByRole('button', { name: 'Delete all' }));

  expect(confirmSpy).toHaveBeenCalled();
  expect(screen.queryByText('First song')).not.toBeInTheDocument();
  expect(screen.queryByText('Second song')).not.toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1'))).toMatchObject({
    songs: [],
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
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(false);
  render(<Songs />);

  fireEvent.click(screen.getByRole('button', { name: 'Tout supprimer' }));

  expect(screen.getByText('First song')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('wedding-2027-local-songs-v1')).songs).toHaveLength(1);
  confirmSpy.mockRestore();
});
