/**
 * DAYDATA ROUTES
 */

const express = require('express');
const router = express.Router();
const dayDataController = require('../controllers/dayDataController');
const { protect } = require('../middleware/auth');

// Все routes требуют токен

/**
 * @route   POST /api/daydata
 * @desc    Создать/обновить данные дня
 * @access  Private
 */
router.post('/', protect, dayDataController.setDayData);

/**
 * @route   GET /api/daydata/all
 * @desc    Получить все данные дня пользователя
 * @access  Private
 */
router.get('/all', protect, dayDataController.getAllDayData);

/**
 * @route   GET /api/daydata/weight/trend
 * @desc    Получить тренд веса
 * @access  Private
 */
router.get('/weight/trend', protect, dayDataController.getWeightTrend);

/**
 * @route   GET /api/daydata/:date
 * @desc    Получить данные за дату
 * @access  Private
 */
router.get('/:date', protect, dayDataController.getDayData);

/**
 * @route   PUT /api/daydata/:date/mood
 * @desc    Установить настроение
 * @access  Private
 */
router.put('/:date/mood', protect, dayDataController.setMood);

/**
 * @route   PUT /api/daydata/:date/weight
 * @desc    Установить вес
 * @access  Private
 */
router.put('/:date/weight', protect, dayDataController.setWeight);

/**
 * @route   DELETE /api/daydata/:date
 * @desc    Удалить данные дня
 * @access  Private
 */
router.delete('/:date', protect, dayDataController.deleteDayData);

module.exports = router;

/**
 * ПОЯСНЕНИЕ:
 * 
 * ВАЖНО: Порядок routes!
 * /all должен быть ПЕРЕД /:date
 * /weight/trend должен быть ПЕРЕД /:date
 * Иначе Express примет "all" или "weight" как date
 * 
 * ENDPOINTS:
 * 
 * POST /api/daydata
 * Body: { date, mood, weight, sleepQuality, energyLevel, notes }
 * 
 * GET /api/daydata/all
 * Все записи пользователя
 * 
 * GET /api/daydata/weight/trend?days=30
 * Тренд веса за N дней
 * 
 * GET /api/daydata/29.01.2026
 * Данные за конкретную дату
 * 
 * PUT /api/daydata/29.01.2026/mood
 * Body: { mood: "😊", moodText: "Хорошее" }
 * 
 * PUT /api/daydata/29.01.2026/weight
 * Body: { weight: 75.5 }
 * 
 * DELETE /api/daydata/29.01.2026
 * Удалить данные за дату
 */