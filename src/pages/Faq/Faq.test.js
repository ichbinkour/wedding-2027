import { fireEvent, render, screen } from '@testing-library/react';
import Faq from './Faq';

test('expands and collapses the selected FAQ answer', () => {
  const { container } = render(<Faq />);

  const question = screen.getByRole('button', { name: 'Quand aura lieu le mariage ?' });
  const answer = container.querySelector('#faq-answer-2');

  expect(question).toHaveAttribute('aria-expanded', 'false');
  expect(answer).toHaveAttribute('aria-hidden', 'true');

  fireEvent.click(question);

  expect(question).toHaveAttribute('aria-expanded', 'true');
  expect(answer).toHaveAttribute('aria-hidden', 'false');
  expect(answer).toHaveTextContent('Le mariage aura lieu le 4 septembre 2027, à partir de 17h00 à la mairie.');
  expect(answer.querySelector('strong')).toHaveTextContent('4 septembre 2027');

  fireEvent.click(question);

  expect(question).toHaveAttribute('aria-expanded', 'false');
  expect(answer).toHaveAttribute('aria-hidden', 'true');
});
