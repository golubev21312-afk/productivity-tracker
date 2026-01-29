/**
 * AUTH ROUTES
 * 
 * Маршруты для аутентификации
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');

/**
 * @route   POST /api/auth/register
 * @desc    Регистрация нового пользователя
 * @access  Public
 * 
 * Body:
 * {
 *   "email": "user@example.com",
 *   "password": "123456",
 *   "name": "John Doe"
 * }
 * 
 * Response:
 * {
 *   "success": true,
 *   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *   "user": {
 *     "id": 1,
 *     "email": "user@example.com",
 *     "name": "John Doe"
 *   }
 * }
 */
router.post('/register', authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Вход пользователя
 * @access  Public
 * 
 * Body:
 * {
 *   "email": "user@example.com",
 *   "password": "123456"
 * }
 * 
 * Response:
 * {
 *   "success": true,
 *   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *   "user": {
 *     "id": 1,
 *     "email": "user@example.com",
 *     "name": "John Doe"
 *   }
 * }
 */
router.post('/login', authController.login);

/**
 * @route   GET /api/auth/me
 * @desc    Получить текущего пользователя
 * @access  Private (требует токен)
 * 
 * Headers:
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * Response:
 * {
 *   "success": true,
 *   "user": {
 *     "id": 1,
 *     "email": "user@example.com",
 *     "name": "John Doe"
 *   }
 * }
 */
router.get('/me', protect, authController.getMe);

module.exports = router;

/**
 * ПОЯСНЕНИЕ:
 * 
 * ROUTES - это определение endpoints (URL)
 * 
 * router.post('/register', ...) означает:
 * POST запрос на /api/auth/register
 * 
 * router.get('/me', protect, ...) означает:
 * GET запрос на /api/auth/me
 * Сначала выполняется protect (проверка токена)
 * Потом выполняется authController.getMe
 * 
 * ПУБЛИЧНЫЕ ROUTES (без protect):
 * - POST /api/auth/register - регистрация
 * - POST /api/auth/login - вход
 * 
 * ПРИВАТНЫЕ ROUTES (с protect):
 * - GET /api/auth/me - получить текущего пользователя
 * 
 * КАК ТЕСТИРОВАТЬ:
 * 
 * 1. Регистрация:
 * POST http://localhost:3001/api/auth/register
 * Body: { "email": "test@test.com", "password": "123456", "name": "Test" }
 * 
 * 2. Получите токен из ответа
 * 
 * 3. Логин:
 * POST http://localhost:3001/api/auth/login
 * Body: { "email": "test@test.com", "password": "123456" }
 * 
 * 4. Получить профиль:
 * GET http://localhost:3001/api/auth/me
 * Headers: Authorization: Bearer <ваш_токен>
 */