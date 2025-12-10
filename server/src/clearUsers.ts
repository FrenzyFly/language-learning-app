import dotenv from 'dotenv';
import { Sequelize } from 'sequelize';

// Загрузка переменных окружения
dotenv.config();

// Создание нового подключения к базе данных
const sequelize = new Sequelize(
  process.env.DB_NAME || 'language_learning',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || '5268',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false
  }
);

// Функция для очистки таблицы пользователей
const clearUsers = async () => {
  try {
    // Подключение к базе данных
    await sequelize.authenticate();
    console.log('Успешное подключение к базе данных.');
    
    // Удаление всех пользователей
    await sequelize.query('DELETE FROM "users";');
    console.log('Все пользователи успешно удалены из базы данных.');
    
    // Закрытие соединения с базой данных
    await sequelize.close();
  } catch (error) {
    console.error('Ошибка при очистке базы данных:', error);
  }
};

// Выполнение функции
clearUsers(); 