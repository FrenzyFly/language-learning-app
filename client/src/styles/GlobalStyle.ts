import { createGlobalStyle } from 'styled-components';
import { AppTheme } from './theme';

export const GlobalStyle = createGlobalStyle<{ theme?: AppTheme }>`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
    background-color: ${({ theme }) => theme?.colors.background};
    color: ${({ theme }) => theme?.colors.text};
    transition: background-color ${({ theme }) => theme?.transitions.medium}, 
                color ${({ theme }) => theme?.transitions.medium};
    min-height: 100vh;
  }

  a {
    text-decoration: none;
    color: ${({ theme }) => theme?.colors.primary};
    transition: color ${({ theme }) => theme?.transitions.fast};

    &:hover {
      color: ${({ theme }) => theme?.colors.secondary};
    }
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    background: ${({ theme }) => theme?.colors.primary};
    color: white;
    font-family: inherit;
    font-size: ${({ theme }) => theme?.fontSizes.medium};
    padding: ${({ theme }) => theme?.spacing.small} ${({ theme }) => theme?.spacing.medium};
    border-radius: ${({ theme }) => theme?.borderRadius.small};
    transition: background-color ${({ theme }) => theme?.transitions.fast};
    
    &:hover {
      background: ${({ theme }) => theme?.colors.secondary};
    }
    
    &:disabled {
      background: ${({ theme }) => theme?.colors.border};
      cursor: not-allowed;
    }
  }

  input, textarea, select {
    font-family: inherit;
    font-size: ${({ theme }) => theme?.fontSizes.medium};
    padding: ${({ theme }) => theme?.spacing.small};
    border: 1px solid ${({ theme }) => theme?.colors.border};
    border-radius: ${({ theme }) => theme?.borderRadius.small};
    background-color: ${({ theme }) => theme?.colors.surface};
    color: ${({ theme }) => theme?.colors.text};
    transition: border-color ${({ theme }) => theme?.transitions.fast};
    outline: none;
    
    &:focus {
      border-color: ${({ theme }) => theme?.colors.primary};
    }
  }
`; 