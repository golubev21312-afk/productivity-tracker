/**
 * ACTIVITY CONTROLLER - CRUD для активностей
 */

const { Activity } = require('../models');

// Создать активность
exports.createActivity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date, type, startTime, endTime, category, action, habit, details } = req.body;

    // Валидация
    if (!date || !type) {
      return res.status(400).json({
        success: false,
        message: 'Дата и тип обязательны'
      });
    }

    if (type === 'good' && (!startTime || !category || !action)) {
      return res.status(400).json({
        success: false,
        message: 'Для полезной активности нужны: startTime, category, action'
      });
    }

    if (type === 'bad' && !habit) {
      return res.status(400).json({
        success: false,
        message: 'Для вредной привычки нужно указать habit'
      });
    }

    const activity = await Activity.create({
      userId,
      date,
      type,
      startTime,
      endTime: endTime || startTime,
      category,
      action,
      habit,
      details
    });

    console.log('✅ Активность создана:', activity.id);

    res.status(201).json({
      success: true,
      message: 'Активность создана',
      activity
    });

  } catch (error) {
    console.error('❌ Ошибка:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить все активности
exports.getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.findAll({
      where: { userId: req.user.id },
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      count: activities.length,
      activities
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить активности за дату
exports.getActivitiesByDate = async (req, res) => {
  try {
    const { date } = req.params;
    
    const activities = await Activity.findAll({
      where: {
        userId: req.user.id,
        date
      },
      order: [['startTime', 'ASC']]
    });

    const totalScore = activities.reduce((sum, a) => sum + a.getScore(), 0);

    res.json({
      success: true,
      date,
      count: activities.length,
      totalScore: parseFloat(totalScore.toFixed(2)),
      activities
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить одну активность
exports.getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Активность не найдена'
      });
    }

    res.json({ success: true, activity });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Обновить активность
exports.updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Активность не найдена'
      });
    }

    await activity.update(req.body);

    res.json({
      success: true,
      message: 'Активность обновлена',
      activity
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Удалить активность
exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Активность не найдена'
      });
    }

    await activity.destroy();

    res.json({
      success: true,
      message: 'Активность удалена'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};