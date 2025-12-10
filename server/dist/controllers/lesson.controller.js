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
exports.completeLesson = exports.getLesson = exports.getLessons = void 0;
const models_1 = require("../models");
// Получение списка всех уроков для выбранного языка
const getLessons = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { languageCode } = req.params;
        if (!languageCode) {
            return res.status(400).json({ message: 'Не указан код языка' });
        }
        // Получаем язык по коду
        const language = yield models_1.Language.findOne({ where: { code: languageCode } });
        if (!language) {
            return res.status(404).json({ message: 'Язык не найден' });
        }
        // Получаем все уроки с информацией о прогрессе пользователя
        const lessons = yield models_1.Lesson.findAll({
            where: { languageId: language.id },
            order: [['type', 'ASC'], ['order', 'ASC']],
            include: [
                {
                    model: models_1.UserLesson,
                    where: { userId },
                    required: false,
                    attributes: ['completed']
                }
            ]
        });
        // Форматируем ответ
        const formattedLessons = lessons.map(lesson => {
            var _a;
            return ({
                id: lesson.id,
                title: lesson.title,
                titleRu: lesson.titleRu,
                titleEn: lesson.titleEn,
                type: lesson.type,
                order: lesson.order,
                completed: ((_a = lesson.UserLessons) === null || _a === void 0 ? void 0 : _a.length) > 0 ? lesson.UserLessons[0].completed : false
            });
        });
        res.status(200).json({ lessons: formattedLessons });
    }
    catch (error) {
        console.error('Ошибка при получении уроков:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.getLessons = getLessons;
// Получение одного урока по ID
const getLesson = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { lessonId } = req.params;
        if (!lessonId) {
            return res.status(400).json({ message: 'Не указан ID урока' });
        }
        // Получаем урок
        const lesson = yield models_1.Lesson.findByPk(lessonId);
        if (!lesson) {
            return res.status(404).json({ message: 'Урок не найден' });
        }
        // Проверяем, есть ли запись о прогрессе пользователя
        let userLesson = yield models_1.UserLesson.findOne({
            where: { userId, lessonId }
        });
        // Если записи нет, создаем ее
        if (!userLesson) {
            userLesson = yield models_1.UserLesson.create({
                userId,
                lessonId,
                completed: false
            });
        }
        // Возвращаем урок с информацией о прогрессе
        res.status(200).json({
            lesson: {
                id: lesson.id,
                title: lesson.title,
                titleRu: lesson.titleRu,
                titleEn: lesson.titleEn,
                type: lesson.type,
                content: lesson.content,
                order: lesson.order,
                completed: userLesson.completed
            }
        });
    }
    catch (error) {
        console.error('Ошибка при получении урока:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.getLesson = getLesson;
// Отметка урока как завершенного
const completeLesson = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Вы не авторизованы' });
        }
        const { lessonId } = req.params;
        if (!lessonId) {
            return res.status(400).json({ message: 'Не указан ID урока' });
        }
        // Получаем урок для проверки его существования
        const lesson = yield models_1.Lesson.findByPk(lessonId);
        if (!lesson) {
            return res.status(404).json({ message: 'Урок не найден' });
        }
        // Находим или создаем запись о прогрессе
        let userLesson = yield models_1.UserLesson.findOne({
            where: { userId, lessonId }
        });
        if (userLesson) {
            // Обновляем существующую запись
            userLesson.completed = true;
            yield userLesson.save();
        }
        else {
            // Создаем новую запись
            userLesson = yield models_1.UserLesson.create({
                userId,
                lessonId,
                completed: true
            });
        }
        res.status(200).json({
            message: 'Урок успешно завершен',
            completed: true
        });
    }
    catch (error) {
        console.error('Ошибка при завершении урока:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
exports.completeLesson = completeLesson;
