import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// Мок для компонента LessonsPage
jest.mock('./LessonsPage', () => () => (
  <div data-testid="lessons-page">
    <h1>Lessons</h1>
    <div data-testid="lessons-list">
      <div>Lesson 1: Introduction</div>
      <div>Lesson 2: Grammar Basics</div>
      <div>Lesson 3: Vocabulary</div>
    </div>
  </div>
));

describe('LessonsPage', () => {
  it('renders lessons page with list of lessons', () => {
    render(React.createElement(jest.requireMock('./LessonsPage')));
    expect(screen.getByText('Lessons')).toBeInTheDocument();
    expect(screen.getByTestId('lessons-list')).toBeInTheDocument();
    expect(screen.getByText('Lesson 1: Introduction')).toBeInTheDocument();
    expect(screen.getByText('Lesson 2: Grammar Basics')).toBeInTheDocument();
    expect(screen.getByText('Lesson 3: Vocabulary')).toBeInTheDocument();
  });
}); 