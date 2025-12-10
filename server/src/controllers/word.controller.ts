import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Word, UserWord, Language } from '../models';

// Получение слов по уроку
export const getWordsByLesson = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const { lessonId } = req.params;

    if (!lessonId) {
      return res.status(400).json({ message: 'Не указан ID урока' });
    }

    // Получаем все слова урока с информацией о статусе изучения
    const words = await Word.findAll({
      where: { lessonId: parseInt(lessonId) },
      include: [
        {
          model: UserWord,
          where: { userId },
          required: false,
          attributes: ['status']
        }
      ]
    });

    // Форматируем ответ
    const formattedWords = words.map(word => {
      const userWords = (word as any).UserWords || [];
      return {
        id: word.id,
        original: word.original,
        translation: word.translation,
        translationRu: word.translationRu,
        translationEn: word.translationEn,
        pronunciation: word.pronunciation,
        status: userWords.length > 0 ? userWords[0].status : null
      };
    });

    res.status(200).json({ words: formattedWords });
  } catch (error) {
    console.error('Ошибка при получении слов:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

// Получение слов пользователя для повторения
export const getUserWords = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const { status } = req.query;
    const { languageCode } = req.params;

    if (!languageCode) {
      return res.status(400).json({ message: 'Не указан код языка' });
    }

    // Получаем язык по коду
    const language = await Language.findOne({ where: { code: languageCode } });
    if (!language) {
      return res.status(404).json({ message: 'Язык не найден' });
    }

    // Формируем условие для поиска по статусу
    const statusCondition = status ? { status } : {};

    // Получаем все слова пользователя
    const userWords = await UserWord.findAll({
      where: {
        userId,
        ...statusCondition
      },
      include: [
        {
          model: Word,
          where: { languageId: language.id },
          required: true
        }
      ]
    });

    // Форматируем ответ
    const formattedWords = userWords.map(userWord => {
      const word = (userWord as any).Word;
      return {
        id: word.id,
        original: word.original,
        translation: word.translation,
        translationRu: word.translationRu,
        translationEn: word.translationEn,
        pronunciation: word.pronunciation,
        status: userWord.status
      };
    });

    res.status(200).json({ words: formattedWords });
  } catch (error) {
    console.error('Ошибка при получении слов пользователя:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

// Поиск слов для повторения
export const searchWords = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const { query } = req.query;
    const { languageCode } = req.params;

    if (!query) {
      return res.status(400).json({ message: 'Не указан поисковый запрос' });
    }

    if (!languageCode) {
      return res.status(400).json({ message: 'Не указан код языка' });
    }

    // Получаем язык по коду
    const language = await Language.findOne({ where: { code: languageCode } });
    if (!language) {
      return res.status(404).json({ message: 'Язык не найден' });
    }

    // Поиск слов, добавленных пользователем для повторения
    const userWords = await UserWord.findAll({
      where: { userId, status: 'learning' },
      include: [
        {
          model: Word,
          where: {
            languageId: language.id,
            [Op.or]: [
              { original: { [Op.like]: `%${query}%` } },
              { translation: { [Op.like]: `%${query}%` } },
              { translationRu: { [Op.like]: `%${query}%` } },
              { translationEn: { [Op.like]: `%${query}%` } }
            ]
          },
          required: true
        }
      ]
    });

    // Форматируем ответ
    const formattedWords = userWords.map(userWord => {
      const word = (userWord as any).Word;
      return {
        id: word.id,
        original: word.original,
        translation: word.translation,
        translationRu: word.translationRu,
        translationEn: word.translationEn,
        pronunciation: word.pronunciation,
        status: userWord.status
      };
    });

    res.status(200).json({ words: formattedWords });
  } catch (error) {
    console.error('Ошибка при поиске слов:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

// Обновление статуса слова
export const updateWordStatus = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const { wordId } = req.params;
    const { status } = req.body;

    if (!wordId) {
      return res.status(400).json({ message: 'Не указан ID слова' });
    }

    if (!status || !['learning', 'mastered'].includes(status)) {
      return res.status(400).json({ message: 'Неверный статус слова' });
    }

    // Проверяем существование слова
    const word = await Word.findByPk(parseInt(wordId));
    if (!word) {
      return res.status(404).json({ message: 'Слово не найдено' });
    }

    // Находим или создаем запись о слове пользователя
    let userWord = await UserWord.findOne({
      where: { userId, wordId: parseInt(wordId) }
    });

    if (userWord) {
      // Обновляем существующую запись
      userWord.status = status as 'learning' | 'mastered';
      await userWord.save();
    } else {
      // Создаем новую запись
      userWord = await UserWord.create({
        userId,
        wordId: parseInt(wordId),
        status: status as 'learning' | 'mastered'
      });
    }

    res.status(200).json({ 
      message: 'Статус слова успешно обновлен',
      status
    });
  } catch (error) {
    console.error('Ошибка при обновлении статуса слова:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};