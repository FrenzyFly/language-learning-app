import { Request, Response } from 'express';
import { User, UserLesson, UserWord, Lesson, Word } from '../models';

// Обновление профиля пользователя
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const { username, email, password, darkTheme, interfaceLanguage } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    // Проверяем, не занят ли email, если он меняется
    if (email && email !== user.email) {
      const existingUserByEmail = await User.findOne({ where: { email } });
      if (existingUserByEmail) {
        return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
      }
      user.email = email;
    }

    // Проверяем, не занят ли username, если он меняется
    if (username && username !== user.username) {
      const existingUserByUsername = await User.findOne({ where: { username } });
      if (existingUserByUsername) {
        return res.status(400).json({ message: 'Пользователь с таким никнеймом уже существует' });
      }
      user.username = username;
    }

    // Обновляем пароль, если он предоставлен
    if (password) {
      user.password = password;
    }

    // Обновляем настройки темы и языка
    if (darkTheme !== undefined) {
      user.darkTheme = darkTheme;
    }

    if (interfaceLanguage) {
      user.interfaceLanguage = interfaceLanguage;
    }

    await user.save();

    res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        selectedLanguage: user.selectedLanguage,
        darkTheme: user.darkTheme,
        interfaceLanguage: user.interfaceLanguage
      }
    });
  } catch (error) {
    console.error('Ошибка при обновлении профиля:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

// Выбор языка для изучения
export const selectLanguage = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const { languageCode, preserveInterfaceLanguage, interfaceLanguage } = req.body;

    if (!languageCode) {
      return res.status(400).json({ message: 'Не указан код языка' });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    user.selectedLanguage = languageCode;
    
    // If preserveInterfaceLanguage is true and interfaceLanguage is provided, keep the current interface language
    if (preserveInterfaceLanguage) {
      // If interfaceLanguage is provided, use it
      if (interfaceLanguage) {
        user.interfaceLanguage = interfaceLanguage;
      } 
      // Otherwise, preserve the current one if it exists
      else if (user.interfaceLanguage) {
        // Keep current value
      } 
      // Default to 'ru' for new users with no interface language
      else {
        user.interfaceLanguage = 'ru';
      }
    }
    
    await user.save();

    res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        selectedLanguage: user.selectedLanguage,
        darkTheme: user.darkTheme,
        interfaceLanguage: user.interfaceLanguage
      }
    });
  } catch (error) {
    console.error('Ошибка при выборе языка:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

// Получение статистики пользователя
export const getUserStats = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as number | undefined;
    
    if (!userId) {
      return res.status(401).json({ message: 'Вы не авторизованы' });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    if (!user.selectedLanguage) {
      return res.status(400).json({ message: 'Вы не выбрали язык для изучения' });
    }

    // Получаем общее количество уроков для выбранного языка
    const totalLessons = await Lesson.count({
      where: { languageId: user.selectedLanguage }
    });

    // Получаем количество завершенных уроков
    const completedLessons = await UserLesson.count({
      where: { 
        userId: userId,
        completed: true
      },
      include: {
        model: Lesson,
        where: { languageId: user.selectedLanguage }
      }
    });

    // Получаем общее количество слов для выбранного языка
    const totalWords = await Word.count({
      where: { languageId: user.selectedLanguage }
    });

    // Получаем количество изученных слов
    const masteredWords = await UserWord.count({
      where: { 
        userId: userId,
        status: 'mastered'
      },
      include: {
        model: Word,
        where: { languageId: user.selectedLanguage }
      }
    });

    res.status(200).json({
      stats: {
        lessonsCompleted: completedLessons,
        totalLessons: totalLessons,
        wordsLearned: masteredWords,
        totalWords: totalWords
      }
    });
  } catch (error) {
    console.error('Ошибка при получении статистики:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
}; 