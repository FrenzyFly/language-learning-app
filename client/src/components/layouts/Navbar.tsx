import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { IconButton } from '../../styles/components';

const NavbarContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.medium};
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

const Logo = styled(Link)`
  font-size: ${({ theme }) => theme.fontSizes.large};
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const BookIcon = styled.span`
  font-size: 24px;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.medium};
`;

const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  padding: ${({ theme }) => theme.spacing.small};
  border-radius: ${({ theme }) => theme.borderRadius.small};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const ProfileIcon = styled(IconButton)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-weight: bold;
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
  }
`;

const ThemeToggle = styled(IconButton)`
  margin-left: ${({ theme }) => theme.spacing.small};
`;

const Navbar: React.FC = () => {
  const { state, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const { isAuthenticated, user } = state;
  
  const getInitials = (name: string) => {
    return name.substring(0, 2).toUpperCase();
  };
  
  const handleProfileClick = () => {
    navigate('/profile');
  };
  
  return (
    <NavbarContainer>
      <Logo to={isAuthenticated ? '/lessons' : '/'}>
        <BookIcon>📚</BookIcon>
        StorytelLing
      </Logo>
      
      <NavLinks>
        {isAuthenticated ? (
          <>
            <NavLink to="/lessons">{t('lessons.title')}</NavLink>
            <NavLink to="/words">{t('words.title')}</NavLink>
            
            <ProfileIcon onClick={handleProfileClick}>
              {user ? getInitials(user.username) : '?'}
            </ProfileIcon>
            
            <ThemeToggle onClick={toggleTheme}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </ThemeToggle>
          </>
        ) : (
          <>
            <NavLink to="/login">{t('auth.login')}</NavLink>
            <NavLink to="/register">{t('auth.register')}</NavLink>
            
            <ThemeToggle onClick={toggleTheme}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </ThemeToggle>
          </>
        )}
      </NavLinks>
    </NavbarContainer>
  );
};

export default Navbar; 