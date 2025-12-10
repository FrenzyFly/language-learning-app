"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const word_controller_1 = require("../controllers/word.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Маршруты для слов (все требуют аутентификации)
router.get('/lesson/:lessonId', auth_middleware_1.authMiddleware, word_controller_1.getWordsByLesson);
router.get('/language/:languageCode', auth_middleware_1.authMiddleware, word_controller_1.getUserWords);
router.get('/search/:languageCode', auth_middleware_1.authMiddleware, word_controller_1.searchWords);
router.put('/:wordId/status', auth_middleware_1.authMiddleware, word_controller_1.updateWordStatus);
exports.default = router;
