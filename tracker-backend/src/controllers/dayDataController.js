/**
 * DAYDATA CONTROLLER - CRUD для данных дня
 */

const { DayData } = require('../models');

/**
 * @route   POST /api/daydata
 * @desc    Создать или обновить данные дня
 * @access  Private
 */
exports.setDayData = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date, mood, moodText, weight, sleepQuality, energyLevel, notes } = req.body;

    console.log('📅 Установка данных дня:', date, 'для пользователя:', userId);

    // Валидация
    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Дата обязательна'
      });
    }

    // Проверяем существует ли запись
    let dayData = await DayData.findOne({
      where: { userId, date }
    });

    if (dayData) {
      // Обновляем существующую
      await dayData.update({
        mood: mood || dayData.mood,
        moodText: moodText || dayData.moodText,
        weight: weight !== undefined ? weight : dayData.weight,
        sleepQuality: sleepQuality !== undefined ? sleepQuality : dayData.sleepQuality,
        energyLevel: energyLevel !== undefined ? energyLevel : dayData.energyLevel,
        notes: notes !== undefined ? notes : dayData.notes
      });

      console.log('✅ Данные дня обновлены');
    } else {
      // Создаём новую
      dayData = await DayData.create({
        userId,
        date,
        mood: mood || '😐',
        moodText: moodText || 'Нормальное',
        weight,
        sleepQuality,
        energyLevel,
        notes
      });

      console.log('✅ Данные дня созданы');
    }

    res.json({
      success: true,
      message: dayData.isNewRecord ? 'Данные созданы' : 'Данные обновлены',
      dayData
    });

  } catch (error) {
    console.error('❌ Ошибка установки данных дня:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/daydata/:date
 * @desc    Получить данные за конкретную дату
 * @access  Private
 */
exports.getDayData = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.params;

    console.log('📅 Получение данных дня:', date);

    const dayData = await DayData.findOne({
      where: { userId, date }
    });

    if (!dayData) {
      // Возвращаем дефолтные значения
      return res.json({
        success: true,
        dayData: {
          date,
          mood: '😐',
          moodText: 'Нормальное',
          moodBonus: 0,
          weight: null,
          sleepQuality: null,
          energyLevel: null,
          notes: null
        }
      });
    }

    res.json({
      success: true,
      dayData
    });

  } catch (error) {
    console.error('❌ Ошибка получения данных дня:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   PUT /api/daydata/:date/mood
 * @desc    Быстрая установка настроения
 * @access  Private
 */
exports.setMood = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.params;
    const { mood, moodText } = req.body;

    console.log('😊 Установка настроения:', mood, 'для даты:', date);

    // Валидация
    const validMoods = ['😢', '😐', '😊', '😄', '🤩'];
    if (!validMoods.includes(mood)) {
      return res.status(400).json({
        success: false,
        message: 'Невалидное настроение. Используйте: 😢, 😐, 😊, 😄, 🤩'
      });
    }

    // Получаем или создаём
    const [dayData] = await DayData.findOrCreate({
      where: { userId, date },
      defaults: {
        userId,
        date,
        mood,
        moodText: moodText || 'Нормальное'
      }
    });

    // Обновляем если уже существовал
    if (!dayData.isNewRecord) {
      await dayData.update({ mood, moodText });
    }

    res.json({
      success: true,
      message: 'Настроение установлено',
      dayData
    });

  } catch (error) {
    console.error('❌ Ошибка установки настроения:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   PUT /api/daydata/:date/weight
 * @desc    Быстрая установка веса
 * @access  Private
 */
exports.setWeight = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.params;
    const { weight } = req.body;

    console.log('⚖️ Установка веса:', weight, 'кг для даты:', date);

    // Валидация
    if (!weight || weight < 30 || weight > 300) {
      return res.status(400).json({
        success: false,
        message: 'Вес должен быть от 30 до 300 кг'
      });
    }

    // Получаем или создаём
    const [dayData] = await DayData.findOrCreate({
      where: { userId, date },
      defaults: {
        userId,
        date,
        weight,
        mood: '😐',
        moodText: 'Нормальное'
      }
    });

    // Обновляем если уже существовал
    if (!dayData.isNewRecord) {
      await dayData.update({ weight });
    }

    res.json({
      success: true,
      message: 'Вес установлен',
      dayData
    });

  } catch (error) {
    console.error('❌ Ошибка установки веса:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/daydata/weight/trend
 * @desc    Получить тренд веса за последние N дней
 * @access  Private
 */
exports.getWeightTrend = async (req, res) => {
  try {
    const userId = req.user.id;
    const days = parseInt(req.query.days) || 30;

    console.log('📊 Получение тренда веса за', days, 'дней');

    const data = await DayData.findAll({
      where: {
        userId,
        weight: { [require('sequelize').Op.ne]: null }
      },
      order: [['date', 'DESC']],
      limit: days,
      attributes: ['date', 'weight']
    });

    // Разворачиваем чтобы старые были первыми
    const trend = data.reverse();

    res.json({
      success: true,
      days: trend.length,
      trend
    });

  } catch (error) {
    console.error('❌ Ошибка получения тренда веса:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/daydata/all
 * @desc    Получить все данные дня пользователя
 * @access  Private
 */
exports.getAllDayData = async (req, res) => {
  try {
    const userId = req.user.id;

    console.log('📋 Получение всех данных дня для пользователя:', userId);

    const data = await DayData.findAll({
      where: { userId },
      order: [['date', 'DESC']]
    });

    res.json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {
    console.error('❌ Ошибка получения данных:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
      error: error.message
    });
  }
};

/**
 * @route   DELETE /api/daydata/:date
 * @desc    Удалить данные дня
 * @access  Private
 */
exports.deleteDayData = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.params;

    console.log('🗑️ Удаление данных дня:', date);

    const dayData = await DayData.findOne({
      where: { userId, date }
    });

    if (!dayData) {
      return res.status(404).json({
        success: false,
        message: 'Данные не найдены'
      });
    }

    await dayData.destroy();

    res.json({
      success: true,
      message: 'Данные дня удалены'
    });

  } catch (error) {
    console.error('❌ Ошибка удаления данных дня:', error.message);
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
 * setDayData():
 * - Универсальный метод для установки любых данных дня
 * - Создаёт новую запись или обновляет существующую
 * - Можно передать: mood, weight, sleepQuality, energyLevel, notes
 * 
 * getDayData():
 * - Получает данные за конкретную дату
 * - Если данных нет - возвращает дефолтные значения
 * - Включает moodBonus и backgroundColor (виртуальные поля)
 * 
 * setMood():
 * - Быстрая установка только настроения
 * - Валидирует что эмодзи правильный
 * 
 * setWeight():
 * - Быстрая установка только веса
 * - Валидирует диапазон (30-300 кг)
 * 
 * getWeightTrend():
 * - Получает историю веса за N дней
 * - По умолчанию 30 дней
 * - Для построения графиков
 * 
 * getAllDayData():
 * - Получает все записи пользователя
 * - Сортировка по дате (новые первые)
 * 
 * deleteDayData():
 * - Удаляет запись за дату
 * 
 * UNIQUE CONSTRAINT:
 * В модели DayData есть уникальный индекс (userId, date)
 * Это значит один пользователь = одна запись на дату
 * findOrCreate автоматически это обрабатывает
 */