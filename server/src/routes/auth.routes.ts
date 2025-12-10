import express from 'express';
import { register, login, resetPassword, getProfile } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = express.Router();

// Маршруты авторизации
router.post('/register', register);
router.post('/login', login);
router.post('/reset-password', resetPassword);
router.get('/profile', authMiddleware, getProfile);

export default router; 