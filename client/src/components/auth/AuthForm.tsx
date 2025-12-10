import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Card,
  Title,
  FormGroup,
  Label,
  Input,
  PrimaryButton,
  FormError,
  Text
} from '../../styles/components';

interface AuthFormProps {
  type: 'login' | 'register' | 'reset';
}

const AuthFormContainer = styled(Card)`
  max-width: 400px;
  margin: 2rem auto;
  padding: ${({ theme }) => theme.spacing.large};
`;

const SuccessMessage = styled.div`
  color: ${({ theme }) => theme.colors.success};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin: ${({ theme }) => theme.spacing.medium} 0;
  padding: ${({ theme }) => theme.spacing.medium};
  background-color: ${({ theme }) => theme.colors.success}20;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  text-align: center;
`;

const PasswordInputWrapper = styled.div`
  position: relative;
  display: flex;
`;

const TogglePasswordButton = styled.button`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  z-index: 10;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const AuthForm: React.FC<AuthFormProps> = ({ type }) => {
  const { login, register, resetPassword, clearError, state } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    newPassword: ''
  });
  
  const [localError, setLocalError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  
  const { username, email, password, confirmPassword, newPassword } = formData;
  
  // Очищаем сообщение об успехе и перенаправляем после успешной регистрации
  useEffect(() => {
    if (state.isAuthenticated) {
      if (type === 'register') {
        setTimeout(() => {
          navigate('/languages');
        }, 2000);
      } else if (type === 'login') {
        navigate('/languages');
      }
    }
  }, [state.isAuthenticated, navigate, type]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Очищаем предыдущие ошибки
    clearError();
    setLocalError(null);
    
    // Проверка обязательных полей при вводе
    if (!value.trim()) {
      if (name === 'username') {
        setLocalError('Имя пользователя обязательно');
      } else if (name === 'email') {
        setLocalError('Email обязателен');
      } else if (name === 'password') {
        setLocalError('Пароль обязателен');
      } else if (name === 'confirmPassword') {
        setLocalError('Подтверждение пароля обязательно');
      }
    } else if (name === 'email' && !/\S+@\S+\.\S+/.test(value)) {
      setLocalError('Введите корректный email');
    } else if ((name === 'password' || name === 'newPassword') && value.length < 6) {
      setLocalError('Пароль должен содержать минимум 6 символов');
    } else if (name === 'confirmPassword' && value !== password) {
      setLocalError('Пароли не совпадают');
    } else if (name === 'username' && value.length < 3) {
      setLocalError('Имя пользователя должно содержать минимум 3 символа');
    }
  };
  
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  
  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  
  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };
  
  const validateForm = () => {
    if (type === 'login') {
      if (!email || !password) {
        setLocalError('Пожалуйста, заполните email и пароль');
        return false;
      }
    } else if (type === 'register') {
      if (!username) {
        setLocalError('Пожалуйста, введите имя пользователя');
        return false;
      }
      
      if (!email) {
        setLocalError('Пожалуйста, введите email');
        return false;
      }
      
      if (!password) {
        setLocalError('Пожалуйста, введите пароль');
        return false;
      }
      
      if (!confirmPassword) {
        setLocalError('Пожалуйста, подтвердите пароль');
        return false;
      }
      
      if (username.length < 3) {
        setLocalError('Имя пользователя должно содержать минимум 3 символа');
        return false;
      }
      
      if (password.length < 6) {
        setLocalError('Пароль должен содержать минимум 6 символов');
        return false;
      }
      
      if (password !== confirmPassword) {
        setLocalError('Пароли не совпадают');
        return false;
      }
      
      if (!/\S+@\S+\.\S+/.test(email)) {
        setLocalError('Пожалуйста, введите корректный email');
        return false;
      }
    } else if (type === 'reset') {
      if (!email) {
        setLocalError('Пожалуйста, введите email');
        return false;
      }
      
      if (!newPassword) {
        setLocalError('Пожалуйста, введите новый пароль');
        return false;
      }
      
      if (newPassword.length < 6) {
        setLocalError('Новый пароль должен содержать минимум 6 символов');
        return false;
      }
      
      if (!/\S+@\S+\.\S+/.test(email)) {
        setLocalError('Пожалуйста, введите корректный email');
        return false;
      }
    }
    
    return true;
  };
  
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Проверяем форму перед отправкой
    if (!validateForm()) {
      return;
    }
    
    if (type === 'login') {
      try {
        await login(email, password);
      } catch (error) {
        console.error('Login error:', error);
      }
    } else if (type === 'register') {
      try {
        await register(username, email, password);
        // Store the current interface language in local storage to preserve it
        // This will be used during language selection after registration
        const currentInterfaceLanguage = t('language');
        localStorage.setItem('preferred_interface_language', currentInterfaceLanguage);
        setSuccessMessage('Регистрация успешна! Перенаправляем на страницу выбора языка...');
      } catch (error) {
        console.error('Registration error:', error);
      }
    } else if (type === 'reset') {
      try {
        const success = await resetPassword(email, newPassword);
        if (success) {
          setSuccessMessage('Пароль успешно обновлен! Вы можете войти, используя новый пароль.');
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        }
      } catch (error) {
        console.error('Password reset error:', error);
      }
    }
  };

  // Проверяем заполнены ли все необходимые поля
  const isFormValid = () => {
    if (type === 'login') {
      return !!email && !!password;
    } else if (type === 'register') {
      return (
        !!username && username.length >= 3 &&
        !!email && /\S+@\S+\.\S+/.test(email) &&
        !!password && password.length >= 6 &&
        !!confirmPassword && password === confirmPassword
      );
    } else if (type === 'reset') {
      return !!email && /\S+@\S+\.\S+/.test(email) && !!newPassword && newPassword.length >= 6;
    }
    return false;
  };
  
  return (
    <AuthFormContainer>
      <Title>
        {type === 'login' && t('auth.login')}
        {type === 'register' && t('auth.register')}
        {type === 'reset' && t('auth.reset_password')}
      </Title>
      
      {successMessage && <SuccessMessage>{successMessage}</SuccessMessage>}
      {(state.error || localError) && (
        <FormError>{localError || state.error}</FormError>
      )}

      <form onSubmit={onSubmit}>
        {type === 'register' && (
          <FormGroup>
            <Label htmlFor="username">{t('auth.username')}</Label>
            <Input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={onChange}
              autoComplete="username"
              style={!username && localError ? { borderColor: 'red' } : {}}
            />
          </FormGroup>
        )}
        
        <FormGroup>
          <Label htmlFor="email">{t('auth.email')}</Label>
          <Input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={onChange}
            autoComplete="email"
            style={!email && localError ? { borderColor: 'red' } : {}}
          />
        </FormGroup>
        
        {type === 'login' || type === 'register' ? (
          <FormGroup>
            <Label htmlFor="password">{t('auth.password')}</Label>
            <PasswordInputWrapper>
              <Input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={onChange}
                autoComplete={type === 'login' ? 'current-password' : 'new-password'}
                style={!password && localError ? { borderColor: 'red' } : {}}
              />
              <TogglePasswordButton 
                type="button"
                onClick={togglePasswordVisibility}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </TogglePasswordButton>
            </PasswordInputWrapper>
          </FormGroup>
        ) : (
          <FormGroup>
            <Label htmlFor="newPassword">{t('auth.new_password')}</Label>
            <PasswordInputWrapper>
              <Input
                type={showNewPassword ? "text" : "password"}
                id="newPassword"
                name="newPassword"
                value={newPassword}
                onChange={onChange}
                autoComplete="new-password"
                style={!newPassword && localError ? { borderColor: 'red' } : {}}
              />
              <TogglePasswordButton 
                type="button"
                onClick={toggleNewPasswordVisibility}
                tabIndex={-1}
                aria-label={showNewPassword ? "Hide password" : "Show password"}
              >
                {showNewPassword ? "Hide" : "Show"}
              </TogglePasswordButton>
            </PasswordInputWrapper>
          </FormGroup>
        )}
        
        {type === 'register' && (
          <FormGroup>
            <Label htmlFor="confirmPassword">{t('auth.confirm_password')}</Label>
            <PasswordInputWrapper>
              <Input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={onChange}
                autoComplete="new-password"
                style={(!confirmPassword || confirmPassword !== password) && localError ? { borderColor: 'red' } : {}}
              />
              <TogglePasswordButton 
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                tabIndex={-1}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </TogglePasswordButton>
            </PasswordInputWrapper>
          </FormGroup>
        )}
        
        <PrimaryButton type="submit" disabled={state.loading || !isFormValid()}>
          {type === 'login' && t('auth.login_button')}
          {type === 'register' && t('auth.register_button')}
          {type === 'reset' && t('auth.reset_button')}
        </PrimaryButton>
      </form>
      
      {type === 'login' && (
        <>
          <Text>
            <Link to="/register">{t('auth.to_register')}</Link>
          </Text>
          <Text>
            <Link to="/reset-password">{t('auth.to_reset')}</Link>
          </Text>
        </>
      )}
      
      {type === 'register' && (
        <Text>
          <Link to="/login">{t('auth.to_login')}</Link>
        </Text>
      )}
      
      {type === 'reset' && (
        <Text>
          <Link to="/login">{t('auth.to_login')}</Link>
        </Text>
      )}
    </AuthFormContainer>
  );
};

export default AuthForm; 