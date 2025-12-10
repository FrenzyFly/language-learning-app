import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import FlashcardsPage from './FlashcardsPage';
import { getTheme } from '../../styles/theme';

// Мок для react-router-dom
jest.mock('react-router-dom', () => ({
  useNavigate: () => jest.fn()
}));

// Мок для AuthContext
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    state: {
      user: {
        selectedLanguage: 'en',
        darkTheme: false
      }
    }
  })
}));

// Мок для LanguageContext
jest.mock('../../context/LanguageContext', () => ({
  useLanguage: () => ({
    t: (key: string) => key,
    language: 'ru',
    setLanguage: jest.fn()
  })
}));

// Мок для localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
    length: 0,
    key: (index: number) => '',
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Подготовка тестовых данных для localStorage
beforeEach(() => {
  // Очищаем localStorage перед каждым тестом
  localStorage.clear();
  
  // Устанавливаем тестовые данные для упражнений с карточками
  localStorage.setItem('flashcard_exercise', JSON.stringify([
    { id: 1, word: 'apple', definition: 'яблоко', status: 'learning', lessonId: '1', language: 'en' },
    { id: 2, word: 'book', definition: 'книга', status: 'learning', lessonId: '1', language: 'en' },
    { id: 3, word: 'car', definition: 'машина', status: 'learning', lessonId: '1', language: 'en' }
  ]));
});

// Вспомогательная функция для рендеринга с ThemeProvider
const renderWithTheme = (component: React.ReactNode) => {
  return render(
    <ThemeProvider theme={getTheme('light')}>
      {component}
    </ThemeProvider>
  );
};

test('renders Flashcards page', () => {
  renderWithTheme(<FlashcardsPage />);

  // Проверяем наличие элементов на странице
  expect(screen.getByTestId('flashcards-title')).toBeInTheDocument();
});

test('flips card when clicked', () => {
  renderWithTheme(<FlashcardsPage />);

  // Находим карточку и кликаем на нее
  const cardElement = screen.getByTestId('flashcard');
  fireEvent.click(cardElement);
  
  // Проверяем состояние карточки после клика - проверяем по атрибуту data-flipped
  expect(cardElement).toHaveAttribute('data-flipped', 'true');
});

test('navigates to next card', () => {
  renderWithTheme(<FlashcardsPage />);
  
  // Кликаем на кнопку Next
  const nextButton = screen.getByText(/flashcards.next/i);
  fireEvent.click(nextButton);
  
  // Проверяем, что индекс карточки изменился
  expect(screen.getByTestId('current-index')).toHaveTextContent('2');
});

test('navigates to previous card', () => {
  renderWithTheme(<FlashcardsPage />);
  
  // Переходим на вторую карточку
  fireEvent.click(screen.getByText(/flashcards.next/i));
  
  // Возвращаемся на первую карточку
  fireEvent.click(screen.getByText(/flashcards.previous/i));
  
  // Проверяем, что индекс карточки вернулся к 1
  expect(screen.getByTestId('current-index')).toHaveTextContent('1');
}); 