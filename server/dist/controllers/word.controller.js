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
exports.updateWordStatus = exports.searchWords = exports.getUserWords = exports.getWordsByLesson = void 0;
const sequelize_1 = require("sequelize");
const models_1 = require("../models");
// Получение слов по уроку
const getWordsByLesson = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { lessonId } = req.params;
        if (!lessonId) {
            return res.status(400).json({ message: 'Не указан ID урока' });
        }
        // Получаем все слова урока с информацией о статусе изучения
        const words = yield models_1.Word.findAll({
            where: { lessonId: parseInt(lessonId) },
            include: [
                {
                    model: models_1.UserWord,
                    where: { userId },
                    required: false,
                    attributes: ['status']
                }
            ]
        });
        // Форматируем ответ
        const formattedWords = words.map(word => {
            const userWords = word.UserWords || [];
            return {
                id: word.id,
                original: word.original,
                translation: word.translation,
                translationRu: word.translationRu,
                translationEn: word.translationEn,
                pronunciation: word.pronunciation,
                status: userWords.length > 0 ? userWords[0].status : null
            };
        });
        res.status(200).json({ words: formattedWords });
    }
    catch (error) {
        console.error('Ошибка при получении слов:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.getWordsByLesson = getWordsByLesson;
// Получение слов пользователя для повторения
const getUserWords = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { status } = req.query;
        const { languageCode } = req.params;
        if (!languageCode) {
            return res.status(400).json({ message: 'Не указан код языка' });
        }
        // Получаем язык по коду
        const language = yield models_1.Language.findOne({ where: { code: languageCode } });
        if (!language) {
            return res.status(404).json({ message: 'Язык не найден' });
        }
        // Формируем условие для поиска по статусу
        const statusCondition = status ? { status } : {};
        // Получаем все слова пользователя
        const userWords = yield models_1.UserWord.findAll({
            where: Object.assign({ userId }, statusCondition),
            include: [
                {
                    model: models_1.Word,
                    where: { languageId: language.id },
                    required: true
                }
            ]
        });
        // Форматируем ответ
        const formattedWords = userWords.map(userWord => {
            const word = userWord.Word;
            return {
                id: word.id,
                original: word.original,
                translation: word.translation,
                translationRu: word.translationRu,
                translationEn: word.translationEn,
                pronunciation: word.pronunciation,
                status: userWord.status
            };
        });
        res.status(200).json({ words: formattedWords });
    }
    catch (error) {
        console.error('Ошибка при получении слов пользователя:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.getUserWords = getUserWords;
// Поиск слов для повторения
const searchWords = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { query } = req.query;
        const { languageCode } = req.params;
        if (!query) {
            return res.status(400).json({ message: 'Не указан поисковый запрос' });
        }
        if (!languageCode) {
            return res.status(400).json({ message: 'Не указан код языка' });
        }
        // Получаем язык по коду
        const language = yield models_1.Language.findOne({ where: { code: languageCode } });
        if (!language) {
            return res.status(404).json({ message: 'Язык не найден' });
        }
        // Поиск слов, добавленных пользователем для повторения
        const userWords = yield models_1.UserWord.findAll({
            where: { userId, status: 'learning' },
            include: [
                {
                    model: models_1.Word,
                    where: {
                        languageId: language.id,
                        [sequelize_1.Op.or]: [
                            { original: { [sequelize_1.Op.like]: `%${query}%` } },
                            { translation: { [sequelize_1.Op.like]: `%${query}%` } },
                            { translationRu: { [sequelize_1.Op.like]: `%${query}%` } },
                            { translationEn: { [sequelize_1.Op.like]: `%${query}%` } }
                        ]
                    },
                    required: true
                }
            ]
        });
        // Форматируем ответ
        const formattedWords = userWords.map(userWord => {
            const word = userWord.Word;
            return {
                id: word.id,
                original: word.original,
                translation: word.translation,
                translationRu: word.translationRu,
                translationEn: word.translationEn,
                pronunciation: word.pronunciation,
                status: userWord.status
            };
        });
        res.status(200).json({ words: formattedWords });
    }
    catch (error) {
        console.error('Ошибка при поиске слов:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.searchWords = searchWords;
// Обновление статуса слова
const updateWordStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { wordId } = req.params;
        const { status } = req.body;
        if (!wordId) {
            return res.status(400).json({ message: 'Не указан ID слова' });
        }
        if (!status || !['learning', 'mastered'].includes(status)) {
            return res.status(400).json({ message: 'Неверный статус слова' });
        }
        // Проверяем существование слова
        const word = yield models_1.Word.findByPk(parseInt(wordId));
        if (!word) {
            return res.status(404).json({ message: 'Слово не найдено' });
        }
        // Находим или создаем запись о слове пользователя
        let userWord = yield models_1.UserWord.findOne({
            where: { userId, wordId: parseInt(wordId) }
        });
        if (userWord) {
            // Обновляем существующую запись
            userWord.status = status;
            yield userWord.save();
        }
        else {
            // Создаем новую запись
            userWord = yield models_1.UserWord.create({
                userId,
                wordId: parseInt(wordId),
                status: status
            });
        }
        res.status(200).json({
            message: 'Статус слова успешно обновлен',
            status
        });
    }
    catch (error) {
        console.error('Ошибка при обновлении статуса слова:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.updateWordStatus = updateWordStatus;
