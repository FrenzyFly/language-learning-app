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
exports.sequelize = exports.UserWord = exports.UserLesson = exports.Word = exports.Lesson = exports.Language = exports.User = exports.initializeData = void 0;
const User_1 = __importDefault(require("./User"));
exports.User = User_1.default;
const Language_1 = __importDefault(require("./Language"));
exports.Language = Language_1.default;
const Lesson_1 = __importDefault(require("./Lesson"));
exports.Lesson = Lesson_1.default;
const Word_1 = __importDefault(require("./Word"));
exports.Word = Word_1.default;
const UserLesson_1 = __importDefault(require("./UserLesson"));
exports.UserLesson = UserLesson_1.default;
const UserWord_1 = __importDefault(require("./UserWord"));
exports.UserWord = UserWord_1.default;
const database_1 = __importDefault(require("../config/database"));
exports.sequelize = database_1.default;
// Функция для инициализации базовых данных
const initializeData = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Проверяем, есть ли языки в базе
        const languageCount = yield Language_1.default.count();
        // Если языков нет, создаем их
        if (languageCount === 0) {
            yield Language_1.default.bulkCreate([
                {
                    code: 'en',
                    name: 'English',
                    nameRu: 'Английский',
                    nameEn: 'English'
                },
                {
                    code: 'de',
                    name: 'Deutsch',
                    nameRu: 'Немецкий',
                    nameEn: 'German'
                },
                {
                    code: 'ja',
                    name: '日本語',
                    nameRu: 'Японский',
                    nameEn: 'Japanese'
                }
            ]);
            console.log('Языки успешно инициализированы');
        }
    }
    catch (error) {
        console.error('Ошибка при инициализации данных:', error);
    }
});
exports.initializeData = initializeData;
