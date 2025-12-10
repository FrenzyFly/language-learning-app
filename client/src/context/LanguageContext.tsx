import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { InterfaceLanguage } from '../types';
import { useAuth } from './AuthContext';

interface LanguageContextType {
  language: InterfaceLanguage;
  setLanguage: (lang: InterfaceLanguage) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

// Словарь переводов
const translations: Record<string, Record<string, string>> = {
  // Общие фразы
  'app.title': {
    ru: 'Изучение языков',
    en: 'Language Learning'
  },
  'app.loading': {
    ru: 'Загрузка...',
    en: 'Loading...'
  },
  'app.error': {
    ru: 'Произошла ошибка',
    en: 'An error occurred'
  },
  'app.back': {
    ru: 'Назад',
    en: 'Back'
  },
  'app.cancel': {
    ru: 'Отмена',
    en: 'Cancel'
  },
  'language': {
    ru: 'ru',
    en: 'en'
  },

  // Аутентификация
  'auth.email': {
    ru: 'Электронная почта',
    en: 'Email'
  },
  'auth.password': {
    ru: 'Пароль',
    en: 'Password'
  },
  'auth.username': {
    ru: 'Имя пользователя',
    en: 'Username'
  },
  'auth.login': {
    ru: 'Вход',
    en: 'Login'
  },
  'auth.register': {
    ru: 'Регистрация',
    en: 'Register'
  },
  'auth.reset_password': {
    ru: 'Восстановление пароля',
    en: 'Reset Password'
  },
  'auth.new_password': {
    ru: 'Новый пароль',
    en: 'New Password'
  },
  'auth.confirm_password': {
    ru: 'Подтвердите пароль',
    en: 'Confirm Password'
  },
  'auth.login_button': {
    ru: 'Войти',
    en: 'Sign In'
  },
  'auth.register_button': {
    ru: 'Зарегистрироваться',
    en: 'Sign Up'
  },
  'auth.reset_button': {
    ru: 'Сбросить пароль',
    en: 'Reset Password'
  },
  'auth.to_login': {
    ru: 'Уже есть аккаунт? Войти',
    en: 'Already have an account? Sign In'
  },
  'auth.to_register': {
    ru: 'Нет аккаунта? Зарегистрироваться',
    en: 'Don\'t have an account? Sign Up'
  },
  'auth.to_reset': {
    ru: 'Забыли пароль?',
    en: 'Forgot password?'
  },

  // Профиль
  'profile.title': {
    ru: 'Профиль',
    en: 'Profile'
  },
  'profile.edit': {
    ru: 'Редактировать профиль',
    en: 'Edit Profile'
  },
  'profile.save': {
    ru: 'Сохранить',
    en: 'Save'
  },
  'profile.cancel': {
    ru: 'Отмена',
    en: 'Cancel'
  },
  'profile.dark_theme': {
    ru: 'Темная тема',
    en: 'Dark Theme'
  },
  'profile.interface_language': {
    ru: 'Язык интерфейса',
    en: 'Interface Language'
  },
  'profile.logout': {
    ru: 'Выйти',
    en: 'Logout'
  },
  
  // Новые строки профиля
  'profile.username': {
    ru: 'Имя пользователя',
    en: 'Username'
  },
  'profile.email': {
    ru: 'Эл. почта',
    en: 'Email'
  },
  'profile.username_label': {
    ru: 'Имя пользователя:',
    en: 'Username:'
  },
  'profile.email_label': {
    ru: 'Эл. почта:',
    en: 'Email:'
  },
  'profile.statistics': {
    ru: 'Статистика',
    en: 'Statistics'
  },
  'profile.edit_title': {
    ru: 'Изменение профиля',
    en: 'Edit Profile'
  },
  'profile.current_password': {
    ru: 'Текущий пароль',
    en: 'Current Password'
  },
  'profile.confirm_password': {
    ru: 'Подтверждение пароля',
    en: 'Confirm Password'
  },
  'profile.new_password': {
    ru: 'Новый пароль',
    en: 'New Password'
  },
  'profile.change_password': {
    ru: 'Смена пароля',
    en: 'Change Password'
  },
  'profile.app_settings': {
    ru: 'Настройки приложения',
    en: 'App Settings'
  },
  'profile.app_language': {
    ru: 'Язык приложения',
    en: 'App Language'
  },
  'profile.success_message': {
    ru: 'Профиль успешно обновлен',
    en: 'Profile successfully updated'
  },
  
  // Сообщения об ошибках валидации
  'validation.required_fields': {
    ru: 'Имя пользователя и email обязательны',
    en: 'Username and email are required'
  },
  'validation.username_length': {
    ru: 'Имя пользователя должно содержать минимум 3 символа',
    en: 'Username must be at least 3 characters long'
  }, 
  'validation.invalid_email': {
    ru: 'Пожалуйста, введите корректный email',
    en: 'Please enter a valid email'
  },
  'validation.password_short': {
    ru: 'Новый пароль должен содержать минимум 6 символов',
    en: 'New password must be at least 6 characters long'
  },
  'validation.passwords_match': {
    ru: 'Пароли не совпадают',
    en: 'Passwords do not match'
  },
  'validation.current_password_required': {
    ru: 'Для смены пароля необходимо ввести текущий пароль',
    en: 'Current password is required to change password'
  },
  'validation.profile_update_error': {
    ru: 'Не удалось обновить профиль',
    en: 'Failed to update profile'
  },

  // Языки
  'language.select': {
    ru: 'Выбор языка',
    en: 'Select Language'
  },
  'language.english': {
    ru: 'Английский',
    en: 'English'
  },
  'language.german': {
    ru: 'Немецкий',
    en: 'German'
  },
  'language.japanese': {
    ru: 'Японский',
    en: 'Japanese'
  },
  'language.change': {
    ru: 'Изменить язык обучения',
    en: 'Change learning language'
  },
  'language.currently_learning': {
    ru: 'Текущий язык обучения',
    en: 'Currently learning'
  },
  'language.en': {
    ru: 'Английский',
    en: 'English'
  },
  'language.de': {
    ru: 'Немецкий',
    en: 'German'
  },
  'language.ja': {
    ru: 'Японский',
    en: 'Japanese'
  },
  'language.none': {
    ru: 'Не выбран',
    en: 'Not selected'
  },

  // Уроки
  'lessons.title': {
    ru: 'Уроки',
    en: 'Lessons'
  },
  'lessons.grammar': {
    ru: 'Грамматика',
    en: 'Grammar'
  },
  'lessons.vocabulary': {
    ru: 'Лексика',
    en: 'Vocabulary'
  },
  'lessons.complete': {
    ru: 'Завершить урок',
    en: 'Complete Lesson'
  },
  'lessons.exit': {
    ru: 'Выйти из урока',
    en: 'Exit Lesson'
  },
  'lessons.markAsCompleted': {
    ru: 'Отметить как выполненный',
    en: 'Mark as Completed'
  },
  'lessons.lesson_completed': {
    ru: 'Урок выполнен',
    en: 'Lesson completed'
  },
  'lessons.lesson1': {
    ru: 'Урок №1',
    en: 'Lesson #1'
  },
  'lessons.lesson2': {
    ru: 'Урок №2',
    en: 'Lesson #2'
  },
  'lessons.lesson3': {
    ru: 'Урок №3',
    en: 'Lesson #3'
  },
  'lessons.lesson4': {
    ru: 'Урок №4',
    en: 'Lesson #4'
  },
  'lessons.articles': {
    ru: 'Артикли',
    en: 'Articles'
  },
  'lessons.articles_de': {
    ru: 'Артикли в немецком',
    en: 'Articles in German'
  },
  'lessons.plural': {
    ru: 'Множественное число',
    en: 'Plural Forms'
  },
  'lessons.verbs': {
    ru: 'Глаголы',
    en: 'Verbs'
  },
  'lessons.verbs_de': {
    ru: 'Глаголы в немецком',
    en: 'Verbs in German'
  },
  'lessons.verb_tenses': {
    ru: 'Времена глаголов',
    en: 'Verb Tenses'
  },
  'lessons.vocabulary_lesson1': {
    ru: 'Урок №1: The Lost Dog',
    en: 'Lesson #1: The Lost Dog'
  },
  'lessons.vocabulary_lesson2': {
    ru: 'Урок №2: Rainy Day',
    en: 'Lesson #2: Rainy Day'
  },
  'lessons.vocabulary_lesson3': {
    ru: 'Урок №3: The Birthday Surprise',
    en: 'Lesson #3: The Birthday Surprise'
  },
  'lessons.vocabulary_lesson4': {
    ru: 'Урок №4: A Day Without My Phone',
    en: 'Lesson #4: A Day Without My Phone'
  },
  'lessons.vocabulary_lesson5': {
    ru: 'Урок №5: The Unexpected Guest',
    en: 'Lesson #5: The Unexpected Guest'
  },
  'lessons.vocabulary_lesson6': {
    ru: 'Урок №6: The Mountain Climb',
    en: 'Lesson #6: The Mountain Climb'
  },
  'lessons.vocabulary_lesson_simple1': {
    ru: 'Урок №1',
    en: 'Lesson #1'
  },
  'lessons.vocabulary_lesson_simple2': {
    ru: 'Урок №2',
    en: 'Lesson #2'
  },
  'lessons.vocabulary_lesson_simple3': {
    ru: 'Урок №3',
    en: 'Lesson #3'
  },
  'lessons.vocabulary_lesson_simple4': {
    ru: 'Урок №4',
    en: 'Lesson #4'
  },
  'lessons.vocabulary_lesson_simple5': {
    ru: 'Урок №5',
    en: 'Lesson #5'
  },
  'lessons.vocabulary_lesson_simple6': {
    ru: 'Урок №6',
    en: 'Lesson #6'
  },
  'lessons.de.vocabulary_lesson1': {
    ru: 'Урок №1: Der Hund im Park',
    en: 'Lesson #1: Der Hund im Park'
  },
  'lessons.de.vocabulary_lesson2': {
    ru: 'Урок №2: Ein neues Handy',
    en: 'Lesson #2: Ein neues Handy'
  },
  'lessons.de.vocabulary_lesson3': {
    ru: 'Урок №3: Der erste Schultag',
    en: 'Lesson #3: Der erste Schultag'
  },
  'lessons.de.vocabulary_lesson4': {
    ru: 'Урок №4: Die Überraschungsparty',
    en: 'Lesson #4: Die Überraschungsparty'
  },
  'lessons.de.vocabulary_lesson5': {
    ru: 'Урок №5: Ein unerwartetes Abenteuer',
    en: 'Lesson #5: Ein unerwartetes Abenteuer'
  },
  'lessons.de.vocabulary_lesson6': {
    ru: 'Урок №6: Die Entscheidung',
    en: 'Lesson #6: Die Entscheidung'
  },
  'lessons.ja.vocabulary_lesson1': {
    ru: 'Урок №1: 学校へ行きます',
    en: 'Lesson #1: 学校へ行きます'
  },
  'lessons.ja.vocabulary_lesson2': {
    ru: 'Урок №2: わたしのねこ',
    en: 'Lesson #2: わたしのねこ'
  },
  'lessons.ja.vocabulary_lesson3': {
    ru: 'Урок №3: 友だちのたんじょう日',
    en: 'Lesson #3: 友だちのたんじょう日'
  },
  'lessons.ja.vocabulary_lesson4': {
    ru: 'Урок №4: 雨の日の楽しみ',
    en: 'Lesson #4: 雨の日の楽しみ'
  },
  'lessons.ja.vocabulary_lesson5': {
    ru: 'Урок №5: 初めてのアルバイト',
    en: 'Lesson #5: 初めてのアルバイト'
  },
  'lessons.ja.vocabulary_lesson6': {
    ru: 'Урок №6: 家族との思い出',
    en: 'Lesson #6: 家族との思い出'
  },
  'lessons.english_only': {
    ru: 'Этот урок доступен только при изучении английского или немецкого языка. Пожалуйста, измените изучаемый язык в профиле.',
    en: 'This lesson is only available when learning English or German. Please change your learning language in your profile.'
  },
  'lessons.select_words': {
    ru: 'Выбрать слова',
    en: 'Select Words'
  },
  'lessons.cancel_selection': {
    ru: 'Отменить выбор',
    en: 'Cancel Selection'
  },
  'lessons.words_selected': {
    ru: 'выбрано слов',
    en: 'words selected'
  },
  'lessons.mark_as_new': {
    ru: 'Отметить как новые',
    en: 'Mark as New'
  },
  'lessons.mark_as_learning': {
    ru: 'Отметить как изучаемые',
    en: 'Mark as Learning'
  },
  'lessons.mark_as_learned': {
    ru: 'Отметить как изученные',
    en: 'Mark as Learned'
  },
  'lessons.reset_lesson': {
    ru: 'Сбросить прогресс',
    en: 'Reset Progress'
  },
  'lessons.lesson_reset': {
    ru: 'Прогресс урока сброшен',
    en: 'Lesson progress has been reset'
  },
  
  // Слова
  'words.title': {
    ru: 'Мои слова',
    en: 'My Words'
  },
  'words.learning': {
    ru: 'Повторяемые',
    en: 'Learning'
  },
  'words.learned': {
    ru: 'Изученные',
    en: 'Learned'
  },
  'words.empty_learning': {
    ru: 'Список пуст',
    en: 'No words in your learning list'
  },
  'words.empty_learned': {
    ru: 'Список пуст',
    en: 'No words in your learned list'
  },
  'words.add': {
    ru: 'Добавить в изучаемые',
    en: 'Add to Learning'
  },
  'words.mark_learned': {
    ru: 'Отметить как изученное',
    en: 'Mark as Learned'
  },
  'words.search': {
    ru: 'Поиск слов',
    en: 'Search Words'
  },
  'words.remove': {
    ru: 'Удалить',
    en: 'Remove'
  },
  'words.flashcards': {
    ru: 'Флеш-карточки',
    en: 'Flashcards'
  },
  'words.next': {
    ru: 'Следующее',
    en: 'Next'
  },

  // Статистика
  'stats.title': {
    ru: 'Статистика',
    en: 'Statistics'
  },
  'stats.lessons_completed': {
    ru: 'Пройдено уроков',
    en: 'Lessons Completed'
  },
  'stats.words_learned': {
    ru: 'Изучено слов',
    en: 'Words Learned'
  },
  'stats.lessons': {
    ru: 'Уроки',
    en: 'Lessons'
  },
  'stats.words': {
    ru: 'Слова',
    en: 'Words'
  },
  
  // Flashcards
  'flashcards.title': {
    ru: 'Тренировка слов',
    en: 'Words Practice'
  },
  'flashcards.empty': {
    ru: 'Список слов для упражнения пуст. Пожалуйста, вернитесь и выберите слова для повторения.',
    en: 'No words found for practice. Please go back and select words for practice.'
  },
  'flashcards.back_to_words': {
    ru: 'Вернуться к словам',
    en: 'Back to Words'
  },
  'flashcards.show_translation': {
    ru: 'Показать перевод',
    en: 'Show Translation'
  },
  'flashcards.play_sound': {
    ru: 'Прослушать',
    en: 'Listen'
  },
  'flashcards.next': {
    ru: 'Следующее',
    en: 'Next'
  },
  'flashcards.previous': {
    ru: 'Предыдущее',
    en: 'Previous'
  },
  'flashcards.finish': {
    ru: 'Завершить',
    en: 'Finish'
  },
  'flashcards.flip': {
    ru: 'Перевернуть',
    en: 'Flip'
  },
  'flashcards.flip_back': {
    ru: 'Перевернуть обратно',
    en: 'Flip Back'
  },
  'flashcards.learning': {
    ru: 'Изучаю',
    en: 'Learning'
  },
  'flashcards.learned': {
    ru: 'Изучено',
    en: 'Learned'
  },
  'flashcards.remove': {
    ru: 'Удалить',
    en: 'Remove'
  },
  // Grammar lesson titles by language
  'lessons.en_de.lesson1': {
    ru: 'Урок №1: Артикли',
    en: 'Lesson #1: Articles'
  },
  'lessons.en_de.lesson2': {
    ru: 'Урок №2: Множественное число',
    en: 'Lesson #2: Plural Forms'
  },
  'lessons.en_de.lesson3': {
    ru: 'Урок №3: Глаголы',
    en: 'Lesson #3: Verbs'
  },
  'lessons.en_de.lesson4': {
    ru: 'Урок №4: Времена глаголов',
    en: 'Lesson #4: Verb Tenses'
  },
  'lessons.ja.lesson1': {
    ru: 'Урок №1: Письменность',
    en: 'Lesson #1: Writing System'
  },
  'lessons.ja.lesson2': {
    ru: 'Урок №2: Структура предложений',
    en: 'Lesson #2: Sentence Structure'
  },
  'lessons.ja.lesson3': {
    ru: 'Урок №3: Глаголы',
    en: 'Lesson #3: Verbs'
  },
  'lessons.ja.lesson4': {
    ru: 'Урок №4: Прилагательные',
    en: 'Lesson #4: Adjectives'
  },
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const { state } = useAuth();
  const [language, setLanguageState] = useState<InterfaceLanguage>('ru');

  // Обновление языка при изменении пользователя
  useEffect(() => {
    if (state.user) {
      setLanguageState(state.user.interfaceLanguage as InterfaceLanguage);
    }
  }, [state.user]);

  // Установка языка
  const setLanguage = (lang: InterfaceLanguage) => {
    setLanguageState(lang);
  };

  // Функция перевода
  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Хук для доступа к контексту
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}; 