// Типы для аутентификации
export interface User {
  id: number;
  username: string;
  email: string;
  selectedLanguage: string | null;
  darkTheme: boolean;
  interfaceLanguage: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

// Типы для языков
export interface Language {
  code: string;
  name: string;
  nameRu: string;
  nameEn: string;
}

// Типы для уроков
export interface Lesson {
  id: number;
  title: string;
  titleRu: string;
  titleEn: string;
  type: 'grammar' | 'vocabulary';
  content?: string;
  order: number;
  completed: boolean;
}

// Типы для слов
export interface Word {
  id: number;
  original: string;
  translation: string;
  translationRu: string;
  translationEn: string;
  pronunciation: string;
  status: 'learning' | 'mastered' | null;
}

// Тип для статистики пользователя
export interface UserStats {
  lessonsCompleted: number;
  totalLessons: number;
  wordsLearned: number;
  totalWords: number;
}

// Типы для интерфейса приложения
export type ThemeType = 'dark' | 'light';
export type InterfaceLanguage = 'ru' | 'en'; 