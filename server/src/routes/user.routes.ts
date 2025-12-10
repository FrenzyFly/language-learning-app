import { Router } from 'express';
import { updateProfile, selectLanguage, getUserStats } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Маршруты пользователя (все требуют аутентификации)
router.put('/profile', authMiddleware, updateProfile);
router.post('/language', authMiddleware, selectLanguage);
router.get('/stats', authMiddleware, getUserStats);

export default router; 