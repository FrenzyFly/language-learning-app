import { Router } from 'express';
import { getWordsByLesson, getUserWords, searchWords, updateWordStatus } from '../controllers/word.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Маршруты для слов (все требуют аутентификации)
router.get('/lesson/:lessonId', authMiddleware, getWordsByLesson);
router.get('/language/:languageCode', authMiddleware, getUserWords);
router.get('/search/:languageCode', authMiddleware, searchWords);
router.put('/:wordId/status', authMiddleware, updateWordStatus);

export default router; 