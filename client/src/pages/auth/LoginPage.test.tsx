import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { getTheme } from '../../styles/theme';
import LoginPage from './LoginPage';

// Mock dependencies
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    state: {
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null
    },
    login: jest.fn(),
    clearError: jest.fn()
  })
}));

jest.mock('../../context/LanguageContext', () => ({
  useLanguage: () => ({
    t: (key: string) => key,
    language: 'en',
    setLanguage: jest.fn()
  })
}));

// Mock AuthForm component
jest.mock('../../components/auth/AuthForm', () => {
  return function MockAuthForm(props: any) {
    return <div data-testid="auth-form" data-type={props.type}>Auth Form Mock</div>;
  };
});

const renderWithProviders = (component: React.ReactNode) => {
  return render(
    <BrowserRouter>
      <ThemeProvider theme={getTheme('light')}>
        {component}
      </ThemeProvider>
    </BrowserRouter>
  );
};

test('renders login page with auth form', () => {
  renderWithProviders(<LoginPage />);
  
  const authForm = screen.getByTestId('auth-form');
  expect(authForm).toBeInTheDocument();
  expect(authForm).toHaveAttribute('data-type', 'login');
}); 