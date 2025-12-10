import React from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { useTheme } from '../../context/ThemeContext';
import { getTheme } from '../../styles/theme';
import { GlobalStyle } from '../../styles/GlobalStyle';
import Navbar from './Navbar';
import { Container } from '../../styles/components';

const Main = styled.main`
  min-height: calc(100vh - 80px);
  padding-bottom: ${({ theme }) => theme.spacing.large};
`;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { theme } = useTheme();
  const currentTheme = getTheme(theme);

  return (
    <ThemeProvider theme={currentTheme}>
      <GlobalStyle />
      <Navbar />
      <Main>
        <Container>{children}</Container>
      </Main>
    </ThemeProvider>
  );
};

export default Layout; 