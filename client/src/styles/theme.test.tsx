import '@testing-library/jest-dom';
import { getTheme } from './theme';

describe('Theme utilities', () => {
  test('getTheme returns dark theme when themeType is dark', () => {
    const theme = getTheme('dark');
    
    expect(theme.colors.background).toBe('#121212');
    expect(theme.colors.text).toBe('#FFFFFF');
  });
  
  test('getTheme returns light theme when themeType is light', () => {
    const theme = getTheme('light');
    
    expect(theme.colors.background).toBe('#F5F5F5');
    expect(theme.colors.text).toBe('#212121');
  });
}); 