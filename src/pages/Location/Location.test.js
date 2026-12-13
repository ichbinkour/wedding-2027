import { act, fireEvent, render, screen } from '@testing-library/react';
import i18n from '../../i18n';
import Location from './Location';

test('shows a loading message until the map iframe loads', () => {
  const { container } = render(<Location />);

  expect(screen.getByRole('status')).toHaveTextContent(i18n.t('mapLoading'));

  fireEvent.load(container.querySelector('iframe'));

  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('shows a translated fallback link when the map fails to load', () => {
  const { container } = render(<Location />);

  fireEvent.error(container.querySelector('iframe'));

  expect(screen.getByRole('status')).toHaveTextContent(i18n.t('mapError'));
  expect(screen.getAllByRole('link', { name: i18n.t('openMaps') })).toHaveLength(2);
});

test('shows the hometown guide only in English and the split layout in French', async () => {
  const originalLanguage = i18n.language;

  try {
    await act(async () => {
      await i18n.changeLanguage('en');
    });

    const { container } = render(<Location />);
    expect(
      screen.getByRole('heading', { name: 'My Hometown: Fulleren' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Fulleren: The Metropolis of 350 People 🚜' }),
    ).toBeInTheDocument();
    expect(container.querySelectorAll('.hometown-card')).toHaveLength(3);
    expect(container.querySelector('.location-layout')).not.toBeInTheDocument();

    await act(async () => {
      await i18n.changeLanguage('fr');
    });

    expect(
      screen.queryByRole('heading', { name: 'My Hometown: Fulleren' }),
    ).not.toBeInTheDocument();
    expect(container.querySelector('.location-layout--french')).toBeInTheDocument();
    expect(screen.getByText("3 Rue de l'École, 68210 Fulleren, France")).toBeInTheDocument();
  } finally {
    await act(async () => {
      await i18n.changeLanguage(originalLanguage);
    });
  }
});
