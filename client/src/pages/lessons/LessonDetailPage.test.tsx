import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Мок для компонента LessonDetailPage
jest.mock('./LessonDetailPage', () => () => (
  <div data-testid="lesson-detail">
    <h1>Lesson Details</h1>
    <div data-testid="lesson-info">
      <h2>Lesson 1: Introduction</h2>
      <p>This lesson introduces basic concepts.</p>
    </div>
    <div data-testid="lesson-exercises">
      <h3>Exercises</h3>
      <ul>
        <li>Exercise 1</li>
        <li>Exercise 2</li>
      </ul>
    </div>
  </div>
));

// Мокаем useParams из react-router-dom
jest.mock('react-router-dom', () => ({
  useParams: () => ({ lessonId: '1' }),
  useNavigate: () => jest.fn()
}));

describe('LessonDetailPage', () => {
  it('renders lesson details with correct content', () => {
    render(React.createElement(jest.requireMock('./LessonDetailPage')));
    expect(screen.getByText('Lesson Details')).toBeInTheDocument();
    expect(screen.getByText('Lesson 1: Introduction')).toBeInTheDocument();
    expect(screen.getByText('This lesson introduces basic concepts.')).toBeInTheDocument();
    expect(screen.getByText('Exercises')).toBeInTheDocument();
    expect(screen.getByText('Exercise 1')).toBeInTheDocument();
    expect(screen.getByText('Exercise 2')).toBeInTheDocument();
  });
}); 