"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const sequelize_1 = require("sequelize");
// Загрузка переменных окружения
dotenv_1.default.config();
// Создание нового подключения к базе данных
const sequelize = new sequelize_1.Sequelize(process.env.DB_NAME || 'language_learning', process.env.DB_USER || 'postgres', process.env.DB_PASSWORD || '5268', {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false
});
// Функция для очистки таблицы пользователей
const clearUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Подключение к базе данных
        yield sequelize.authenticate();
        console.log('Успешное подключение к базе данных.');
        // Удаление всех пользователей
        yield sequelize.query('DELETE FROM "users";');
        console.log('Все пользователи успешно удалены из базы данных.');
        // Закрытие соединения с базой данных
        yield sequelize.close();
    }
    catch (error) {
        console.error('Ошибка при очистке базы данных:', error);
    }
});
// Выполнение функции
clearUsers();
