import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Card, 
  Title,
  Subtitle,
  FormGroup, 
  Label, 
  Input, 
  PrimaryButton,
  SecondaryButton, 
  FlexContainer, 
  Divider,
  FormError 
} from '../styles/components';

const ProfileCard = styled(Card)`
  max-width: 600px;
  margin: 2rem auto;
  padding: ${({ theme }) => theme.spacing.large};
`;

const ButtonsContainer = styled(FlexContainer)`
  margin-top: ${({ theme }) => theme.spacing.large};
`;

const ToggleContainer = styled(FlexContainer)`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const ToggleButton = styled.button<{ active: boolean }>`
  padding: ${({ theme }) => theme.spacing.small} ${({ theme }) => theme.spacing.medium};
  background-color: ${({ theme, active }) => active ? theme.colors.primary : 'transparent'};
  color: ${({ theme, active }) => active ? 'white' : theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.small};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:first-child {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  
  &:last-child {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  
  &:hover {
    background-color: ${({ theme, active }) => active ? theme.colors.primary : theme.colors.border};
  }
`;

const EditProfilePage: React.FC = () => {
  const { state, updateUser } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: state.user?.username || '',
    email: state.user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const { username, email, currentPassword, newPassword, confirmPassword } = formData;
  
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormError(null);
  };
  
  const validateForm = () => {
    if (!username || !email) {
      setFormError(t('validation.required_fields'));
      return false;
    }
    
    if (username.length < 3) {
      setFormError(t('validation.username_length'));
      return false;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setFormError(t('validation.invalid_email'));
      return false;
    }
    
    if (newPassword && newPassword.length < 6) {
      setFormError(t('validation.password_short'));
      return false;
    }
    
    if (newPassword && newPassword !== confirmPassword) {
      setFormError(t('validation.passwords_match'));
      return false;
    }
    
    if (newPassword && !currentPassword) {
      setFormError(t('validation.current_password_required'));
      return false;
    }
    
    return true;
  };
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      // В реальном приложении здесь будет API-запрос для обновления профиля
      // Пока используем имитацию успешного обновления
      if (state.user) {
        const updatedUser = {
          ...state.user,
          username,
          email,
          interfaceLanguage: language
        };
        
        updateUser(updatedUser);
        
        // Также обновляем язык в контексте
        setLanguage(language);
        
        setSuccess(t('profile.success_message'));
        
        // Очистка полей паролей
        setFormData({
          ...formData,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      }
    } catch (error) {
      setFormError(t('validation.profile_update_error'));
    }
  };
  
  const handleCancel = () => {
    navigate('/profile');
  };
  
  return (
    <ProfileCard>
      <Title>{t('profile.edit_title')}</Title>
      
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="username">{t('profile.username')}</Label>
          <Input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={onChange}
          />
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="email">{t('profile.email')}</Label>
          <Input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={onChange}
          />
        </FormGroup>
        
        <Divider />
        
        <Subtitle>{t('profile.change_password')}</Subtitle>
        
        <FormGroup>
          <Label htmlFor="currentPassword">{t('profile.current_password')}</Label>
          <Input
            type="password"
            id="currentPassword"
            name="currentPassword"
            value={currentPassword}
            onChange={onChange}
          />
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="newPassword">{t('profile.new_password')}</Label>
          <Input
            type="password"
            id="newPassword"
            name="newPassword"
            value={newPassword}
            onChange={onChange}
          />
        </FormGroup>
        
        <FormGroup>
          <Label htmlFor="confirmPassword">{t('profile.confirm_password')}</Label>
          <Input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={confirmPassword}
            onChange={onChange}
          />
        </FormGroup>
        
        <Divider />
        
        <Subtitle>{t('profile.app_settings')}</Subtitle>
        
        <FormGroup>
          <Label>{t('profile.app_language')}</Label>
          <ToggleContainer>
            <ToggleButton
              type="button"
              active={language === 'ru'}
              onClick={() => setLanguage('ru')}
            >
              Русский
            </ToggleButton>
            <ToggleButton
              type="button"
              active={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              English
            </ToggleButton>
          </ToggleContainer>
        </FormGroup>
        
        {formError && <FormError>{formError}</FormError>}
        {success && <p style={{ color: 'green' }}>{success}</p>}
        
        <ButtonsContainer justify="space-between">
          <PrimaryButton type="submit">
            {t('profile.save')}
          </PrimaryButton>
          <SecondaryButton type="button" onClick={handleCancel}>
            {t('profile.cancel')}
          </SecondaryButton>
        </ButtonsContainer>
      </form>
    </ProfileCard>
  );
};

export default EditProfilePage; 