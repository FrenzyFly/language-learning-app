import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { languageAPI, userAPI } from '../../api';
import { Language } from '../../types';
import { Card, Title, PrimaryButton, Loader, FlexContainer } from '../../styles/components';

const LanguageCard = styled(Card)<{ selected?: boolean }>`
  cursor: pointer;
  width: 220px;
  text-align: center;
  transition: all ${({ theme }) => theme.transitions.fast};
  border: 2px solid ${({ theme, selected }) => selected ? theme.colors.primary : 'transparent'};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.large};
  }
`;

const LanguageName = styled.h3`
  margin: ${({ theme }) => theme.spacing.medium} 0;
  font-size: ${({ theme }) => theme.fontSizes.large};
`;

const LanguageOriginal = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const ButtonContainer = styled.div`
  margin-top: ${({ theme }) => theme.spacing.large};
  display: flex;
  justify-content: center;
`;

const LanguageSelectionPage: React.FC = () => {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { state, updateUser } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const languages = await languageAPI.getLanguages();
        setLanguages(languages);
        
        // Если у пользователя уже выбран язык, предвыбираем его
        if (state.user?.selectedLanguage) {
          setSelectedLanguage(state.user.selectedLanguage);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching languages:', error);
        setError('Не удалось загрузить список языков');
        setLoading(false);
      }
    };
    
    fetchLanguages();
  }, [state.user]);
  
  const handleLanguageSelect = (code: string) => {
    setSelectedLanguage(code);
  };
  
  const handleConfirm = async () => {
    if (!selectedLanguage) return;
    
    try {
      // Explicitly ensure we're preserving the interface language
      const updatedUser = await languageAPI.selectLanguage(selectedLanguage);
      
      // Make sure the interface language wasn't changed
      if (state.user?.interfaceLanguage && 
          updatedUser.interfaceLanguage !== state.user.interfaceLanguage) {
        console.log('Interface language was changed unexpectedly, correcting...');
        // If the interface language was changed, fix it by updating the user profile
        const correctedUser = await userAPI.updateProfile({
          interfaceLanguage: state.user.interfaceLanguage
        });
        updateUser(correctedUser);
      } else {
        updateUser(updatedUser);
      }
      
      navigate('/lessons');
    } catch (error) {
      console.error('Error selecting language:', error);
      setError('Не удалось выбрать язык');
    }
  };
  
  if (loading) {
    return <Loader>{t('app.loading')}</Loader>;
  }
  
  if (error) {
    return <div>{error}</div>;
  }
  
  return (
    <div>
      <Title>{t('language.select')}</Title>
      
      <FlexContainer justify="center" gap="2rem">
        {languages.map((language) => (
          <LanguageCard 
            key={language.code}
            selected={selectedLanguage === language.code}
            onClick={() => handleLanguageSelect(language.code)}
          >
            <LanguageOriginal>{language.name}</LanguageOriginal>
            <LanguageName>
              {t('language') === 'ru' ? language.nameRu : language.nameEn}
            </LanguageName>
          </LanguageCard>
        ))}
      </FlexContainer>
      
      <ButtonContainer>
        <PrimaryButton 
          onClick={handleConfirm}
          disabled={!selectedLanguage}
        >
          {t('profile.save')}
        </PrimaryButton>
      </ButtonContainer>
    </div>
  );
};

export default LanguageSelectionPage; 