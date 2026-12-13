import { act, fireEvent, render, screen } from '@testing-library/react';
import i18n from '../../i18n';
import WhereToSleep from './WhereToSleep';

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

afterEach(() => {
  if (originalClipboard) {
    Object.defineProperty(navigator, 'clipboard', originalClipboard);
  } else {
    delete navigator.clipboard;
  }
});

test('copies the contact email and shows a copied icon without changing the text', async () => {
  const writeText = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });

  await act(async () => {
    await i18n.changeLanguage('en');
  });

  const { container } = render(<WhereToSleep />);
  const infoCards = container.querySelectorAll('.where-to-sleep-card--info');
  const accommodationGrids = container.querySelectorAll('.where-to-sleep-grid');
  const nearbyHeading = screen.getByRole('heading', { name: 'Nearby solutions' });
  const emailButton = screen.getByRole('button', { name: 'Copy email address' });

  expect(infoCards).toHaveLength(2);
  expect(infoCards[0]).toHaveTextContent('For the most adventurous');
  expect(infoCards[1]).toHaveTextContent('For the locals');
  expect(infoCards[1]).toHaveTextContent('If you have some spare space and would be happy to host someone overnight, please let us know.');
  expect(infoCards[1]).toHaveTextContent('Or, if you have sleeping bags or air mattresses you could lend us, we’d be very grateful.');
  expect(infoCards[1].querySelector('br')).toBeInTheDocument();
  expect(infoCards[1]).not.toHaveTextContent('It might be more comfortable than staying in the village hall.');
  expect(infoCards[1].compareDocumentPosition(nearbyHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(accommodationGrids[1].querySelector('.where-to-sleep-card-title')).toHaveTextContent(
    'All Airbnb stays around Fulleren',
  );

  await act(async () => {
    fireEvent.click(emailButton);
  });

  expect(writeText).toHaveBeenCalledWith('jenkinsichkour@gmail.com');
  expect(emailButton).not.toHaveClass('where-to-sleep-email--copied');
  expect(emailButton.querySelector('.where-to-sleep-email-icon path')).toHaveAttribute(
    'd',
    'm5 12 4 4L19 6',
  );
  expect(emailButton).toHaveTextContent('jenkinsichkour@gmail.com');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
