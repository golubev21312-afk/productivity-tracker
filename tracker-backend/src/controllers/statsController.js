/**
 * STATS CONTROLLER - Общая статистика
 */

const { Activity, Goal, DayData, User } = require('../models');
const { Op } = require('sequelize');

/**
 * @route   GET /api/stats/day/:date
 * @desc    Полная статистика за день
 * @access  Private
 */
exports.getDaySummary = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.params;

    console.log('📊 Получение статистики за день:', date);

    // Получаем все данные за день
    const [activities, goals, dayData] = await Promise.all([
      Activity.findAll({ where: { userId, date } }),
      Goal.findAll({ where: { userId, date } }),
      DayData.findOne({ where: { userId, date } })
    ]);

    // Подсчёт баллов активностей
    const activityScore = activities.reduce((sum, a) => sum + a.getScore(), 0);
    
    // Подсчёт баллов целей
    const goalScore = goals.reduce((sum, g) => sum + g.getBonus(), 0);
    
    // Бонус за настроение
    const moodBonus = dayData ? dayData.getMoodBonus() : 0;
    
    // Итоговый балл
    const totalScore = activityScore + goalScore + moodBonus;

    // Статистика активностей
    const goodActivities = activities.filter(a => a.type === 'good');
    const badActivities = activities.filter(a => a.type === 'bad');
    
    // Статистика целей
    const totalGoals = goals.length;
    const completedGoals = goals.filter(g => g.completed).length;
    const goalsPercentage = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

    res.json({
      success: true,
      date,
      summary: {
        totalScore: parseFloat(totalScore.toFixed(2)),
        activityScore: parseFloat(activityScore.toFixed(2)),
        goalScore: parseFloat(goalScore.toFixed(1)),
        moodBonus: parseFloat(moodBonus.toFixed(1))
      },
      activities: {
        total: activities.length,
        good: goodActivities.length,
        bad: badActivities.length
      },
      goals: {
        total: totalGoals,
        completed: completedGoals,
        percentage: goalsPercentage
      },
      dayData: dayData ? {
        mood: dayData.mood,
        moodText: dayData.moodText,
        weight: dayData.weight,
        sleepQuality: dayData.sleepQuality,
        energyLevel: dayData.energyLevel
      } : null
    });

  } catch (error) {
    console.error('❌ Ошибка получения статистики дня:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/stats/calendar/:month
 * @desc    Данные для календаря (баллы за каждый день месяца)
 * @access  Private
 */
exports.getCalendarData = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month } = req.params; // Формат: "01.2026"

    console.log('📅 Получение данных календаря за месяц:', month);

    // Генерируем все даты месяца
    const [monthNum, year] = month.split('.');
    const daysInMonth = new Date(year, monthNum, 0).getDate();
    
    const calendarData = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${String(day).padStart(2, '0')}.${month}`;
      
      // Получаем данные за день
      const [activities, goals, dayData] = await Promise.all([
        Activity.findAll({ where: { userId, date }, attributes: ['type', 'duration', 'category', 'habit'] }),
        Goal.findAll({ where: { userId, date }, attributes: ['completed'] }),
        DayData.findOne({ where: { userId, date }, attributes: ['mood', 'moodText'] })
      ]);

      // Подсчёт баллов
      const activityScore = activities.reduce((sum, a) => sum + a.getScore(), 0);
      const goalScore = goals.reduce((sum, g) => sum + g.getBonus(), 0);
      const moodBonus = dayData ? dayData.getMoodBonus() : 0;
      const totalScore = activityScore + goalScore + moodBonus;

      calendarData.push({
        date,
        score: parseFloat(totalScore.toFixed(2)),
        mood: dayData ? dayData.mood : null,
        activitiesCount: activities.length,
        goalsCompleted: goals.filter(g => g.completed).length,
        goalsTotal: goals.length
      });
    }

    res.json({
      success: true,
      month,
      days: daysInMonth,
      data: calendarData
    });

  } catch (error) {
    console.error('❌ Ошибка получения данных календаря:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/stats/overview
 * @desc    Общая статистика за всё время
 * @access  Private
 */
exports.getOverview = async (req, res) => {
  try {
    const userId = req.user.id;

    console.log('📊 Получение общей статистики для пользователя:', userId);

    // Получаем все данные
    const [user, activities, goals, dayDataRecords] = await Promise.all([
      User.findByPk(userId),
      Activity.findAll({ where: { userId } }),
      Goal.findAll({ where: { userId } }),
      DayData.findAll({ where: { userId } })
    ]);

    // Статистика активностей
    const goodActivities = activities.filter(a => a.type === 'good');
    const badActivities = activities.filter(a => a.type === 'bad');
    const totalActivityScore = activities.reduce((sum, a) => sum + a.getScore(), 0);

    // Статистика целей
    const completedGoals = goals.filter(g => g.completed).length;
    const totalGoalScore = goals.reduce((sum, g) => sum + g.getBonus(), 0);

    // Статистика настроения
    const moodStats = {
      '🤩': dayDataRecords.filter(d => d.mood === '🤩').length,
      '😄': dayDataRecords.filter(d => d.mood === '😄').length,
      '😊': dayDataRecords.filter(d => d.mood === '😊').length,
      '😐': dayDataRecords.filter(d => d.mood === '😐').length,
      '😢': dayDataRecords.filter(d => d.mood === '😢').length
    };

    // Топ категорий активностей
    const categoryCount = {};
    goodActivities.forEach(a => {
      categoryCount[a.category] = (categoryCount[a.category] || 0) + 1;
    });

    const topCategories = Object.entries(categoryCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([category, count]) => ({ category, count }));

    // Последние записи веса
    const weightRecords = dayDataRecords
      .filter(d => d.weight !== null)
      .sort((a, b) => new Date(b.date.split('.').reverse().join('-')) - new Date(a.date.split('.').reverse().join('-')))
      .slice(0, 10);

    const currentWeight = weightRecords.length > 0 ? weightRecords[0].weight : null;
    const startWeight = weightRecords.length > 0 ? weightRecords[weightRecords.length - 1].weight : null;
    const weightChange = currentWeight && startWeight ? parseFloat((currentWeight - startWeight).toFixed(1)) : null;

    res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        memberSince: user.createdAt
      },
      activities: {
        total: activities.length,
        good: goodActivities.length,
        bad: badActivities.length,
        totalScore: parseFloat(totalActivityScore.toFixed(2))
      },
      goals: {
        total: goals.length,
        completed: completedGoals,
        completionRate: goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0,
        totalScore: parseFloat(totalGoalScore.toFixed(1))
      },
      mood: {
        totalRecords: dayDataRecords.length,
        distribution: moodStats
      },
      weight: {
        current: currentWeight,
        start: startWeight,
        change: weightChange,
        records: weightRecords.length
      },
      topCategories,
      daysTracked: new Set(activities.map(a => a.date)).size
    });

  } catch (error) {
    console.error('❌ Ошибка получения общей статистики:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/stats/trends
 * @desc    Тренды за последние N дней
 * @access  Private
 */
exports.getTrends = async (req, res) => {
  try {
    const userId = req.user.id;
    const days = parseInt(req.query.days) || 7;

    console.log('📈 Получение трендов за', days, 'дней');

    // Получаем последние даты
    const allActivities = await Activity.findAll({
      where: { userId },
      attributes: ['date'],
      group: ['date'],
      order: [['date', 'DESC']],
      limit: days
    });

    const dates = [...new Set(allActivities.map(a => a.date))].slice(0, days).reverse();

    const trends = [];

    for (const date of dates) {
      const [activities, goals, dayData] = await Promise.all([
        Activity.findAll({ where: { userId, date } }),
        Goal.findAll({ where: { userId, date } }),
        DayData.findOne({ where: { userId, date } })
      ]);

      const activityScore = activities.reduce((sum, a) => sum + a.getScore(), 0);
      const goalScore = goals.reduce((sum, g) => sum + g.getBonus(), 0);
      const moodBonus = dayData ? dayData.getMoodBonus() : 0;
      const totalScore = activityScore + goalScore + moodBonus;

      trends.push({
        date,
        totalScore: parseFloat(totalScore.toFixed(2)),
        activitiesCount: activities.length,
        goalsCompleted: goals.filter(g => g.completed).length,
        mood: dayData ? dayData.mood : null
      });
    }

    res.json({
      success: true,
      days: trends.length,
      trends
    });

  } catch (error) {
    console.error('❌ Ошибка получения трендов:', error.message);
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
 * getDaySummary():
 * - Полная статистика за конкретный день
 * - Общий балл = активности + цели + настроение
 * - Разбивка по компонентам
 * - Для главного экрана приложения
 * 
 * getCalendarData():
 * - Данные для календаря за месяц
 * - Балл каждого дня
 * - Настроение каждого дня (для цвета)
 * - Количество активностей и целей
 * - Для визуализации календаря
 * 
 * getOverview():
 * - Общая статистика за всё время
 * - Топ категорий активностей
 * - Прогресс веса
 * - Распределение настроений
 * - Для экрана статистики/прогресса
 * 
 * getTrends():
 * - Тренды за последние N дней
 * - Для построения графиков
 * - По умолчанию 7 дней
 * - Можно задать: ?days=30
 * 
 * ВСЕ ENDPOINT-Ы ОБЪЕДИНЯЮТ:
 * Activities + Goals + DayData = Полная картина дня
 * 
 * ПРИМЕНЕНИЕ В UI:
 * 
 * 1. Главный экран:
 * GET /api/stats/day/29.01.2026
 * Показывает: "Сегодня: 15 баллов ⭐⭐⭐"
 * 
 * 2. Календарь:
 * GET /api/stats/calendar/01.2026
 * Раскрашивает каждый день по баллам
 * 
 * 3. Прогресс:
 * GET /api/stats/overview
 * Показывает: "За всё время: 150 активностей, 45 целей"
 * 
 * 4. Графики:
 * GET /api/stats/trends?days=30
 * Строит график баллов за месяц
 */