"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lesson_controller_1 = require("../controllers/lesson.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Маршруты для уроков (все требуют аутентификации)
router.get('/language/:languageCode', auth_middleware_1.authMiddleware, lesson_controller_1.getLessons);
router.get('/:lessonId', auth_middleware_1.authMiddleware, lesson_controller_1.getLesson);
router.post('/:lessonId/complete', auth_middleware_1.authMiddleware, lesson_controller_1.completeLesson);
exports.default = router;
