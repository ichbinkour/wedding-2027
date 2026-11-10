import { fireEvent, render, screen } from '@testing-library/react';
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
