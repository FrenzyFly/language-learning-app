import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Получение списка доступных языков
router.get('/', async (req, res) => {
  try {
    // Возвращаем фиксированный список языков согласно ТЗ
    res.status(200).json({
      languages: [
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
      ]
    });
  } catch (error) {
    console.error('Ошибка при получении языков:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

export default router; 