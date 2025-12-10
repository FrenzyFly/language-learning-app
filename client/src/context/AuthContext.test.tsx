import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthProvider, useAuth } from './AuthContext';

// Mock component to test the hook
const TestComponent = () => {
  const { state } = useAuth();
  return (
    <div>
      <div data-testid="loading">{state.loading.toString()}</div>
      <div data-testid="auth-status">{state.isAuthenticated.toString()}</div>
      <div data-testid="user">{state.user ? 'User exists' : 'No user'}</div>
    </div>
  );
};

// Mock the API calls
jest.mock('../api', () => ({
  authAPI: {
    getProfile: jest.fn(() => Promise.resolve(null)),
    login: jest.fn(),
    register: jest.fn(),
    resetPassword: jest.fn()
  }
}));

test('AuthProvider provides the correct initial state', () => {
  render(
    <AuthProvider>
      <TestComponent />
    </AuthProvider>
  );
  
  expect(screen.getByTestId('loading').textContent).toBe('false');
  expect(screen.getByTestId('auth-status').textContent).toBe('false');
  expect(screen.getByTestId('user').textContent).toBe('No user');
}); 