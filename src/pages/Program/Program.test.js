import { act, render, screen } from '@testing-library/react';
import i18n from '../../i18n';
import Program from './Program';

test('renders the English program descriptions and emphasis', async () => {
  await act(async () => {
    await i18n.changeLanguage('en');
  });

  render(<Program />);

  const ceremonyHeading = screen.getByRole('heading', {
    name: 'Town Hall Ceremony (The Legal Bit)',
  });
  const ceremony = ceremonyHeading.closest('li');

  expect(ceremony.querySelector('em')).toHaveTextContent('have');
  expect(
    screen.getByRole('heading', {
      name: 'Vin d’Honneur (Drinks, Snacks & Photos)',
    }).querySelector('em'),
  ).toHaveTextContent('Vin d’Honneur');
});
