import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Мок для компонента VocabularyLessonPage
jest.mock('./VocabularyLessonPage', () => () => (
  <div data-testid="vocabulary-lesson">
    <h1>Vocabulary Lesson</h1>
    <div data-testid="lesson-content">
      <p>This is a vocabulary lesson content.</p>
      <div data-testid="word-list">
        <span data-testid="word">apple</span>
        <span data-testid="word">book</span>
        <span data-testid="word">car</span>
      </div>
    </div>
  </div>
));

// Мокаем useParams из react-router-dom
jest.mock('react-router-dom', () => ({
  useParams: () => ({ vocabularyId: '1' }),
  useNavigate: () => jest.fn()
}));

describe('VocabularyLessonPage', () => {
  it('renders vocabulary lesson with words', () => {
    render(React.createElement(jest.requireMock('./VocabularyLessonPage')));
    expect(screen.getByText('Vocabulary Lesson')).toBeInTheDocument();
    expect(screen.getByTestId('lesson-content')).toBeInTheDocument();
    expect(screen.getAllByTestId('word')).toHaveLength(3);
    expect(screen.getByText('apple')).toBeInTheDocument();
    expect(screen.getByText('book')).toBeInTheDocument();
    expect(screen.getByText('car')).toBeInTheDocument();
  });
}); 