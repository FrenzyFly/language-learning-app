import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { AuthProvider } from './AuthContext';

// Мок для AuthContext
jest.mock('./AuthContext', () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useAuth: () => ({
    state: {
      user: {
        interfaceLanguage: 'ru'
      }
    }
  })
}));

// Простой тестовый компонент для проверки перевода
function TestComponent() {
  const { t } = useLanguage();
  return (
    <div data-testid="translation">{t('app.title')}</div>
  );
}

describe('LanguageContext', () => {
  it('should provide translation for Russian language', () => {
    render(
      <AuthProvider>
        <LanguageProvider>
          <TestComponent />
        </LanguageProvider>
      </AuthProvider>
    );
    
    expect(screen.getByTestId('translation').textContent).toBe('Изучение языков');
  });
}); 