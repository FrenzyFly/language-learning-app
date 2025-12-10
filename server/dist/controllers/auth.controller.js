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
exports.getProfile = exports.resetPassword = exports.login = exports.register = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const models_1 = require("../models");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret123';
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, username, password } = req.body;
        if (!email || !username || !password) {
            return res.status(400).json({ message: 'Все поля обязательны для заполнения' });
        }
        // Проверка на существующего пользователя
        const existingUserByEmail = yield models_1.User.findOne({ where: { email } });
        if (existingUserByEmail) {
            return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
        }
        const existingUserByUsername = yield models_1.User.findOne({ where: { username } });
        if (existingUserByUsername) {
            return res.status(400).json({ message: 'Пользователь с таким никнеймом уже существует' });
        }
        // Создание нового пользователя
        const user = yield models_1.User.create({
            email,
            username,
            password,
            darkTheme: true,
            interfaceLanguage: 'ru'
        });
        // Генерация токена
        const token = jsonwebtoken_1.default.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({
            token,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                selectedLanguage: user.selectedLanguage,
                darkTheme: user.darkTheme,
                interfaceLanguage: user.interfaceLanguage
            }
        });
    }
    catch (error) {
        console.error('Ошибка при регистрации:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Все поля обязательны для заполнения' });
        }
        // Проверка существования пользователя
        const user = yield models_1.User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: 'Неверный email или пароль' });
        }
        // Проверка пароля
        const isPasswordValid = yield user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Неверный email или пароль' });
        }
        // Генерация токена
        const token = jsonwebtoken_1.default.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({
            token,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                selectedLanguage: user.selectedLanguage,
                darkTheme: user.darkTheme,
                interfaceLanguage: user.interfaceLanguage
            }
        });
    }
    catch (error) {
        console.error('Ошибка при входе:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.login = login;
const resetPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, newPassword } = req.body;
        if (!email || !newPassword) {
            return res.status(400).json({ message: 'Все поля обязательны для заполнения' });
        }
        // Проверка существования пользователя
        const user = yield models_1.User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
        // Обновление пароля
        user.password = newPassword;
        yield user.save();
        res.status(200).json({ message: 'Пароль успешно обновлен' });
    }
    catch (error) {
        console.error('Ошибка при сбросе пароля:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.resetPassword = resetPassword;
const getProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const user = yield models_1.User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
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
    }
    catch (error) {
        console.error('Ошибка при получении профиля:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.getProfile = getProfile;
