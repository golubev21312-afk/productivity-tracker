/**
 * STATS ROUTES
 */

const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { protect } = require('../middleware/auth');

// Все routes требуют токен

/**
 * @route   GET /api/stats/overview
 * @desc    Общая статистика за всё время
 * @access  Private
 */
router.get('/overview', protect, statsController.getOverview);

/**
 * @route   GET /api/stats/trends
 * @desc    Тренды за последние N дней
 * @access  Private
 * @query   days - количество дней (по умолчанию 7)
 */
router.get('/trends', protect, statsController.getTrends);

/**
 * @route   GET /api/stats/calendar/:month
 * @desc    Данные для календаря за месяц
 * @access  Private
 * @example GET /api/stats/calendar/01.2026
 */
router.get('/calendar/:month', protect, statsController.getCalendarData);

/**
 * @route   GET /api/stats/day/:date
 * @desc    Полная статистика за день
 * @access  Private
 * @example GET /api/stats/day/29.01.2026
 */
router.get('/day/:date', protect, statsController.getDaySummary);

module.exports = router;

/**
 * ПОЯСНЕНИЕ:
 * 
 * ПОРЯДОК ВАЖЕН:
 * /overview должен быть ПЕРЕД /day/:date
 * /trends должен быть ПЕРЕД /day/:date
 * /calendar/:month должен быть ПЕРЕД /day/:date
 * 
 * Иначе Express примет "overview", "trends", "calendar"
 * как значение параметра :date
 * 
 * ENDPOINTS:
 * 
 * GET /api/stats/overview
 * Общая статистика за всё время
 * 
 * GET /api/stats/trends?days=7
 * Тренды за последние 7 дней (или другое число)
 * 
 * GET /api/stats/calendar/01.2026
 * Данные для календаря за январь 2026
 * 
 * GET /api/stats/day/29.01.2026
 * Полная сводка за конкретный день
 */