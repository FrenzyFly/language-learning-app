import axios from 'axios';
import { User, Language, Lesson, Word, UserStats } from '../types';

const API_URL = 'http://localhost:5000/api';

// Настройка axios с перехватчиком для добавления токена
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчик для добавления токена
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// API для аутентификации
export const authAPI = {
  register: async (username: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { username, email, password });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  resetPassword: async (email: string, newPassword: string) => {
    const response = await api.post('/auth/reset-password', { email, newPassword });
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data.user as User;
  },
};

// API для языков
export const languageAPI = {
  getLanguages: async () => {
    const response = await api.get('/languages');
    return response.data.languages as Language[];
  },
  selectLanguage: async (languageCode: string) => {
    try {
      // Get the current user to preserve the interface language
      const currentUser = await authAPI.getProfile();
      
      // Check for a stored interface language preference (used after registration)
      const storedPreference = localStorage.getItem('preferred_interface_language');
      
      // Use stored preference, or current user's setting, or default to 'ru'
      const interfaceLanguage = storedPreference || currentUser.interfaceLanguage || 'ru';
      
      // If we used a stored preference, clear it after use
      if (storedPreference) {
        localStorage.removeItem('preferred_interface_language');
      }
      
      const response = await api.post('/users/language', { 
        languageCode,
        preserveInterfaceLanguage: true,
        interfaceLanguage
      });
      return response.data.user as User;
    } catch (error) {
      console.error('Error preserving interface language:', error);
      // Fallback to basic language selection if getting profile fails
      const response = await api.post('/users/language', { languageCode });
      return response.data.user as User;
    }
  },
};

// API для уроков
export const lessonAPI = {
  getLessons: async (languageCode: string) => {
    const response = await api.get(`/lessons/language/${languageCode}`);
    return response.data.lessons as Lesson[];
  },
  getLesson: async (lessonId: number) => {
    const response = await api.get(`/lessons/${lessonId}`);
    return response.data.lesson as Lesson;
  },
  completeLesson: async (lessonId: number) => {
    const response = await api.post(`/lessons/${lessonId}/complete`);
    return response.data;
  },
};

// API для слов
export const wordAPI = {
  getWordsByLesson: async (lessonId: number) => {
    const response = await api.get(`/words/lesson/${lessonId}`);
    return response.data.words as Word[];
  },
  getUserWords: async (languageCode: string, status?: string) => {
    const url = status 
      ? `/words/language/${languageCode}?status=${status}`
      : `/words/language/${languageCode}`;
    const response = await api.get(url);
    return response.data.words as Word[];
  },
  searchWords: async (languageCode: string, query: string) => {
    const response = await api.get(`/words/search/${languageCode}?query=${query}`);
    return response.data.words as Word[];
  },
  updateWordStatus: async (wordId: number, status: 'learning' | 'mastered') => {
    const response = await api.put(`/words/${wordId}/status`, { status });
    return response.data;
  },
};

// API для пользователя
export const userAPI = {
  updateProfile: async (data: Partial<User>) => {
    const response = await api.put('/users/profile', data);
    return response.data.user as User;
  },
  getUserStats: async () => {
    const response = await api.get('/users/stats');
    return response.data.stats as UserStats;
  },
}; 