import { Router } from 'express';
import { getLessons, getLesson, completeLesson } from '../controllers/lesson.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Маршруты для уроков (все требуют аутентификации)
router.get('/language/:languageCode', authMiddleware, getLessons);
router.get('/:lessonId', authMiddleware, getLesson);
router.post('/:lessonId/complete', authMiddleware, completeLesson);

export default router; 