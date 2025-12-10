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
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const models_1 = require("./models");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const language_routes_1 = __importDefault(require("./routes/language.routes"));
const lesson_routes_1 = __importDefault(require("./routes/lesson.routes"));
const word_routes_1 = __importDefault(require("./routes/word.routes"));
// Загрузка переменных окружения
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Проверка работы сервера
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API сервера приложения для изучения языков работает' });
});
// Маршруты
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', user_routes_1.default);
app.use('/api/languages', language_routes_1.default);
app.use('/api/lessons', lesson_routes_1.default);
app.use('/api/words', word_routes_1.default);
// Подключение к базе данных и запуск сервера
const startServer = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield models_1.sequelize.authenticate();
        console.log('Успешное подключение к базе данных.');
        // Синхронизация моделей с базой данных
        yield models_1.sequelize.sync({ alter: true });
        // Инициализация базовых данных
        yield (0, models_1.initializeData)();
        app.listen(PORT, () => {
            console.log(`Сервер запущен на порту ${PORT}`);
        });
    }
    catch (error) {
        console.error('Не удалось подключиться к базе данных:', error);
    }
});
startServer();
