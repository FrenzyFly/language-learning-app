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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserStats = exports.selectLanguage = exports.updateProfile = void 0;
const models_1 = require("../models");
// Обновление профиля пользователя
const updateProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { username, email, password, darkTheme, interfaceLanguage } = req.body;
        const user = yield models_1.User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
        // Проверяем, не занят ли email, если он меняется
        if (email && email !== user.email) {
            const existingUserByEmail = yield models_1.User.findOne({ where: { email } });
            if (existingUserByEmail) {
                return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
            }
            user.email = email;
        }
        // Проверяем, не занят ли username, если он меняется
        if (username && username !== user.username) {
            const existingUserByUsername = yield models_1.User.findOne({ where: { username } });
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
        yield user.save();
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
        console.error('Ошибка при обновлении профиля:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.updateProfile = updateProfile;
// Выбор языка для изучения
const selectLanguage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { languageCode } = req.body;
        if (!languageCode) {
            return res.status(400).json({ message: 'Не указан код языка' });
        }
        const user = yield models_1.User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
        user.selectedLanguage = languageCode;
        yield user.save();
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
        console.error('Ошибка при выборе языка:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.selectLanguage = selectLanguage;
// Получение статистики пользователя
const getUserStats = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const user = yield models_1.User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
        if (!user.selectedLanguage) {
            return res.status(400).json({ message: 'Вы не выбрали язык для изучения' });
        }
        // Получаем общее количество уроков для выбранного языка
        const totalLessons = yield models_1.Lesson.count({
            where: { languageId: user.selectedLanguage }
        });
        // Получаем количество завершенных уроков
        const completedLessons = yield models_1.UserLesson.count({
            where: {
                userId: userId,
                completed: true
            },
            include: {
                model: models_1.Lesson,
                where: { languageId: user.selectedLanguage }
            }
        });
        // Получаем общее количество слов для выбранного языка
        const totalWords = yield models_1.Word.count({
            where: { languageId: user.selectedLanguage }
        });
        // Получаем количество изученных слов
        const masteredWords = yield models_1.UserWord.count({
            where: {
                userId: userId,
                status: 'mastered'
            },
            include: {
                model: models_1.Word,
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
    }
    catch (error) {
        console.error('Ошибка при получении статистики:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.getUserStats = getUserStats;
