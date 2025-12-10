import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AuthState, User } from '../types';
import { authAPI } from '../api';

// Начальное состояние
const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null
};

// Типы действий
type AuthAction =
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAIL'; payload: string }
  | { type: 'REGISTER_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'REGISTER_FAIL'; payload: string }
  | { type: 'RESET_PASSWORD_SUCCESS'; payload: string }
  | { type: 'RESET_PASSWORD_FAIL'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'USER_LOADED'; payload: User }
  | { type: 'AUTH_ERROR' }
  | { type: 'CLEAR_ERROR' }
  | { type: 'UPDATE_USER'; payload: User };

// Редьюсер
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null
      };
    case 'LOGIN_FAIL':
    case 'REGISTER_FAIL':
    case 'AUTH_ERROR':
      localStorage.removeItem('token');
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: action.type === 'AUTH_ERROR' ? 'Ошибка аутентификации' : action.payload
      };
    case 'RESET_PASSWORD_SUCCESS':
      return {
        ...state,
        error: null,
        loading: false
      };
    case 'RESET_PASSWORD_FAIL':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'LOGOUT':
      localStorage.removeItem('token');
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null
      };
    case 'USER_LOADED':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        loading: false,
        error: null
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload
      };
    default:
      return state;
  }
};

// Контекст
interface AuthContextType {
  state: AuthState;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string, newPassword: string) => Promise<boolean>;
  logout: () => void;
  loadUser: () => Promise<void>;
  clearError: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Провайдер
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Загрузка пользователя
  const loadUser = async () => {
    try {
      if (state.token) {
        const user = await authAPI.getProfile();
        dispatch({ type: 'USER_LOADED', payload: user });
      } else {
        dispatch({ type: 'AUTH_ERROR' });
      }
    } catch (error) {
      dispatch({ type: 'AUTH_ERROR' });
    }
  };

  // Вход
  const login = async (email: string, password: string) => {
    try {
      const data = await authAPI.login(email, password);
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: data.user, token: data.token }
      });
    } catch (error: any) {
      dispatch({
        type: 'LOGIN_FAIL',
        payload: error.response?.data?.message || 'Ошибка входа'
      });
    }
  };

  // Регистрация
  const register = async (username: string, email: string, password: string) => {
    try {
      const data = await authAPI.register(username, email, password);
      dispatch({
        type: 'REGISTER_SUCCESS',
        payload: { user: data.user, token: data.token }
      });
    } catch (error: any) {
      dispatch({
        type: 'REGISTER_FAIL',
        payload: error.response?.data?.message || 'Ошибка регистрации'
      });
    }
  };

  // Сброс пароля
  const resetPassword = async (email: string, newPassword: string): Promise<boolean> => {
    try {
      await authAPI.resetPassword(email, newPassword);
      dispatch({ 
        type: 'RESET_PASSWORD_SUCCESS',
        payload: 'Пароль успешно обновлен'
      });
      return true;
    } catch (error: any) {
      dispatch({
        type: 'RESET_PASSWORD_FAIL',
        payload: error.response?.data?.message || 'Ошибка сброса пароля'
      });
      return false;
    }
  };

  // Выход
  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  // Очистка ошибки
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  // Обновление пользователя
  const updateUser = (user: User) => {
    dispatch({ type: 'UPDATE_USER', payload: user });
  };

  // Загрузка пользователя при инициализации - закомментируем, чтобы отключить автоматическую проверку
  // useEffect(() => {
  //   loadUser();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  return (
    <AuthContext.Provider
      value={{ state, login, register, resetPassword, logout, loadUser, clearError, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Хук для доступа к контексту
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 