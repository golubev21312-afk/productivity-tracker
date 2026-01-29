/**
 * GOAL CONTROLLER - CRUD для целей
 */

const { Goal } = require('../models');

/**
 * @route   POST /api/goals
 * @desc    Создать новую цель
 * @access  Private
 */
exports.createGoal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date, text } = req.body;

    console.log('🎯 Создание цели для пользователя:', userId);

    // Валидация
    if (!date || !text) {
      return res.status(400).json({
        success: false,
        message: 'Дата и текст цели обязательны'
      });
    }

    if (text.length > 200) {
      return res.status(400).json({
        success: false,
        message: 'Текст цели не должен превышать 200 символов'
      });
    }

    // Создаём цель
    const goal = await Goal.create({
      userId,
      date,
      text,
      completed: false
    });

    console.log('✅ Цель создана:', goal.id);

    res.status(201).json({
      success: true,
      message: 'Цель создана',
      goal
    });

  } catch (error) {
    console.error('❌ Ошибка создания цели:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/goals
 * @desc    Получить все цели пользователя
 * @access  Private
 */
exports.getAllGoals = async (req, res) => {
  try {
    const userId = req.user.id;

    console.log('📋 Получение всех целей пользователя:', userId);

    const goals = await Goal.findAll({
      where: { userId },
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      count: goals.length,
      goals
    });

  } catch (error) {
    console.error('❌ Ошибка получения целей:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/goals/:date
 * @desc    Получить цели за конкретную дату
 * @access  Private
 */
exports.getGoalsByDate = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.params;

    console.log('📅 Получение целей за дату:', date);

    const goals = await Goal.findAll({
      where: {
        userId,
        date
      },
      order: [['createdAt', 'ASC']]
    });

    // Статистика
    const total = goals.length;
    const completed = goals.filter(g => g.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    const totalBonus = goals.reduce((sum, g) => sum + g.getBonus(), 0);

    res.json({
      success: true,
      date,
      stats: {
        total,
        completed,
        percentage,
        totalBonus: parseFloat(totalBonus.toFixed(1))
      },
      goals
    });

  } catch (error) {
    console.error('❌ Ошибка получения целей по дате:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/goals/single/:id
 * @desc    Получить одну цель по ID
 * @access  Private
 */
exports.getGoalById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const goal = await Goal.findOne({
      where: {
        id,
        userId
      }
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Цель не найдена'
      });
    }

    res.json({
      success: true,
      goal
    });

  } catch (error) {
    console.error('❌ Ошибка получения цели:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   PUT /api/goals/:id
 * @desc    Обновить цель (в т.ч. отметить как выполненную)
 * @access  Private
 */
exports.updateGoal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const updates = req.body;

    console.log('✏️ Обновление цели:', id);

    // Находим цель
    const goal = await Goal.findOne({
      where: {
        id,
        userId
      }
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Цель не найдена'
      });
    }

    // Обновляем
    await goal.update(updates);

    console.log('✅ Цель обновлена:', id, 'completed:', goal.completed);

    res.json({
      success: true,
      message: 'Цель обновлена',
      goal
    });

  } catch (error) {
    console.error('❌ Ошибка обновления цели:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   PUT /api/goals/:id/toggle
 * @desc    Переключить статус выполнения цели (completed)
 * @access  Private
 */
exports.toggleGoal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const goal = await Goal.findOne({
      where: {
        id,
        userId
      }
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Цель не найдена'
      });
    }

    // Переключаем статус
    goal.completed = !goal.completed;
    await goal.save();

    console.log('✅ Цель переключена:', id, '→', goal.completed);

    res.json({
      success: true,
      message: goal.completed ? 'Цель выполнена!' : 'Цель снова активна',
      goal
    });

  } catch (error) {
    console.error('❌ Ошибка переключения цели:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   DELETE /api/goals/:id
 * @desc    Удалить цель
 * @access  Private
 */
exports.deleteGoal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    console.log('🗑️ Удаление цели:', id);

    // Находим цель
    const goal = await Goal.findOne({
      where: {
        id,
        userId
      }
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: 'Цель не найдена'
      });
    }

    // Удаляем
    await goal.destroy();

    console.log('✅ Цель удалена:', id);

    res.json({
      success: true,
      message: 'Цель удалена'
    });

  } catch (error) {
    console.error('❌ Ошибка удаления цели:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * ПОЯСНЕНИЕ:
 * 
 * CRUD операции для целей:
 * 
 * createGoal():
 * - Создаёт новую цель
 * - Валидирует длину текста (max 200 символов)
 * - По умолчанию completed = false
 * 
 * getAllGoals():
 * - Получает все цели пользователя
 * - Сортирует по дате (новые первые)
 * 
 * getGoalsByDate():
 * - Получает цели за конкретную дату
 * - Подсчитывает статистику:
 *   - total: общее количество
 *   - completed: выполненные
 *   - percentage: процент выполнения
 *   - totalBonus: общий бонус (+0.5 за каждую)
 * 
 * updateGoal():
 * - Обновляет любые поля цели
 * - Можно изменить text или completed
 * 
 * toggleGoal():
 * - Быстрое переключение completed
 * - true ↔ false
 * - Удобно для UI (галочка)
 * 
 * deleteGoal():
 * - Удаляет цель
 * - Только свои цели
 * 
 * БОНУСЫ:
 * За каждую выполненную цель пользователь получает +0.5 балла
 * goal.getBonus() - метод из модели Goal
 */