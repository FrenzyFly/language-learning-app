import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  Card, 
  Title, 
  Subtitle, 
  Text, 
  PrimaryButton, 
  SecondaryButton,
  FlexContainer,
  Divider
} from '../styles/components';

const ProfileCard = styled(Card)`
  max-width: 600px;
  margin: 2rem auto;
  padding: ${({ theme }) => theme.spacing.large};
`;

const ButtonsContainer = styled(FlexContainer)`
  margin-top: ${({ theme }) => theme.spacing.large};
`;

const InfoItem = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const InfoLabel = styled.span`
  font-weight: 600;
  margin-right: ${({ theme }) => theme.spacing.small};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const LanguageLink = styled(Link)`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: underline;
  
  &:hover {
    text-decoration: none;
  }
`;

const ProfilePage: React.FC = () => {
  const { state, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const { user } = state;
  
  if (!user) {
    return <div>{t('app.loading')}</div>;
  }
  
  const handleEditProfile = () => {
    navigate('/profile/edit');
  };
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  return (
    <ProfileCard>
      <Title>{t('profile.title')}</Title>
      
      <InfoItem>
        <InfoLabel>{t('profile.username_label')}</InfoLabel>
        <Text>{user.username}</Text>
      </InfoItem>
      
      <InfoItem>
        <InfoLabel>{t('profile.email_label')}</InfoLabel>
        <Text>{user.email}</Text>
      </InfoItem>
      
      <Divider />
      
      <Subtitle>
        {user.selectedLanguage === 'en' ? t('language.english') : 
         user.selectedLanguage === 'de' ? t('language.german') : 
         user.selectedLanguage === 'ja' ? t('language.japanese') : ''}
      </Subtitle>
      <InfoItem>
        <LanguageLink to="/stats">
          {t('profile.statistics')}
        </LanguageLink>
      </InfoItem>
      
      <ButtonsContainer justify="space-between">
        <PrimaryButton onClick={handleEditProfile}>
          {t('profile.edit')}
        </PrimaryButton>
        <SecondaryButton onClick={handleLogout}>
          {t('profile.logout')}
        </SecondaryButton>
      </ButtonsContainer>
    </ProfileCard>
  );
};

export default ProfilePage; 