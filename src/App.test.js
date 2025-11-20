import { render, screen } from '@testing-library/react';
import App from './App';

test('renders mandarin flashcards app', () => {
  render(<App />);
  const titleElement = screen.getByText(/Mandarin Flashcards/i);
  expect(titleElement).toBeInTheDocument();
});
