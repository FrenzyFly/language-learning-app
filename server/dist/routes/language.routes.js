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
const express_1 = require("express");
const router = (0, express_1.Router)();
// Получение списка доступных языков
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Возвращаем фиксированный список языков согласно ТЗ
        res.status(200).json({
            languages: [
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
            ]
        });
    }
    catch (error) {
        console.error('Ошибка при получении языков:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
}));
exports.default = router;
