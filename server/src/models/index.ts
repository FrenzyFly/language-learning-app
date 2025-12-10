import User from './User';
import Language from './Language';
import Lesson from './Lesson';
import Word from './Word';
import UserLesson from './UserLesson';
import UserWord from './UserWord';
import sequelize from '../config/database';

// Функция для инициализации базовых данных
export const initializeData = async () => {
  try {
    // Проверяем, есть ли языки в базе
    const languageCount = await Language.count();
    
    // Если языков нет, создаем их
    if (languageCount === 0) {
      await Language.bulkCreate([
        {
          code: 'en',
          name: 'English',
          nameRu: 'Английский',
          nameEn: 'English'
        },
        {
          code: 'de',
          name: 'Deutsch',
          nameRu: 'Немецкий',
          nameEn: 'German'
        },
        {
          code: 'ja',
          name: '日本語',
          nameRu: 'Японский',
          nameEn: 'Japanese'
        }
      ]);
      console.log('Языки успешно инициализированы');
    }
  } catch (error) {
    console.error('Ошибка при инициализации данных:', error);
  }
};

export {
  User,
  Language,
  Lesson,
  Word,
  UserLesson,
  UserWord,
  sequelize
}; 