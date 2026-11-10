import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './components/Header/Header';

test('switches the navigation language', async () => {
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>,
  );

  expect(screen.getByRole('link', { name: 'Accueil' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'EN' }));
  await waitFor(() => {
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });
});
