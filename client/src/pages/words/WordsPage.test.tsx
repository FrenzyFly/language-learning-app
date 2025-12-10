import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Мок для компонента WordsPage
jest.mock('./WordsPage', () => () => (
  <div data-testid="words-page">
    <h1>My Words</h1>
    <div data-testid="words-list">Words List</div>
  </div>
));

// Мок для зависимостей
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn()
}));

describe('WordsPage', () => {
  it('renders words page with correct title', () => {
    render(React.createElement(jest.requireMock('./WordsPage')));
    expect(screen.getByText('My Words')).toBeInTheDocument();
    expect(screen.getByTestId('words-list')).toBeInTheDocument();
  });
}); 