/**
 * GOAL ROUTES
 */

const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');
const { protect } = require('../middleware/auth');

// Все routes требуют токен

/**
 * @route   POST /api/goals
 * @desc    Создать цель
 * @access  Private
 */
router.post('/', protect, goalController.createGoal);

/**
 * @route   GET /api/goals
 * @desc    Получить все цели пользователя
 * @access  Private
 */
router.get('/', protect, goalController.getAllGoals);

/**
 * @route   GET /api/goals/:date
 * @desc    Получить цели за дату
 * @access  Private
 */
router.get('/:date', protect, goalController.getGoalsByDate);

/**
 * @route   GET /api/goals/single/:id
 * @desc    Получить одну цель
 * @access  Private
 */
router.get('/single/:id', protect, goalController.getGoalById);

/**
 * @route   PUT /api/goals/:id
 * @desc    Обновить цель
 * @access  Private
 */
router.put('/:id', protect, goalController.updateGoal);

/**
 * @route   PUT /api/goals/:id/toggle
 * @desc    Переключить статус completed
 * @access  Private
 */
router.put('/:id/toggle', protect, goalController.toggleGoal);

/**
 * @route   DELETE /api/goals/:id
 * @desc    Удалить цель
 * @access  Private
 */
router.delete('/:id', protect, goalController.deleteGoal);

module.exports = router;

/**
 * ПОЯСНЕНИЕ:
 * 
 * ENDPOINTS:
 * 
 * POST /api/goals
 * Body: { date: "29.01.2026", text: "Сделать зарядку" }
 * 
 * GET /api/goals
 * Все цели пользователя
 * 
 * GET /api/goals/29.01.2026
 * Цели за конкретную дату + статистика
 * 
 * GET /api/goals/single/1
 * Одна цель по ID
 * 
 * PUT /api/goals/1
 * Body: { text: "Новый текст" } или { completed: true }
 * 
 * PUT /api/goals/1/toggle
 * Быстрое переключение completed (без body)
 * 
 * DELETE /api/goals/1
 * Удалить цель
 */