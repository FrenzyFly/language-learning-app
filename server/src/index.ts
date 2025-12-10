import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize, initializeData } from './models';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import languageRoutes from './routes/language.routes';
import lessonRoutes from './routes/lesson.routes';
import wordRoutes from './routes/word.routes';

// Загрузка переменных окружения
dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Проверка работы сервера
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: 'API сервера приложения для изучения языков работает' });
});

// Маршруты
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/languages', languageRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/words', wordRoutes);

// Подключение к базе данных и запуск сервера
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Успешное подключение к базе данных.');
    
    // Синхронизация моделей с базой данных
    await sequelize.sync({ alter: true });
    
    // Инициализация базовых данных
    await initializeData();
    
    app.listen(PORT, () => {
      console.log(`Сервер запущен на порту ${PORT}`);
    });
  } catch (error) {
    console.error('Не удалось подключиться к базе данных:', error);
  }
};

startServer(); 