/**
 * DAYDATA MODEL (PostgreSQL + Sequelize)
 * 
 * Данные пользователя за день (настроение, вес, и т.д.)
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const DayData = sequelize.define('DayData', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },

  date: {
    type: DataTypes.STRING,
    allowNull: false
  },

  mood: {
    type: DataTypes.ENUM('😢', '😐', '😊', '😄', '🤩'),
    defaultValue: '😐'
  },

  moodText: {
    type: DataTypes.ENUM('Плохое', 'Нормальное', 'Хорошее', 'Отличное', 'Супер!'),
    defaultValue: 'Нормальное'
  },

  weight: {
    type: DataTypes.FLOAT,
    allowNull: true,
    validate: {
      min: {
        args: 30,
        msg: 'Вес не может быть меньше 30 кг'
      },
      max: {
        args: 300,
        msg: 'Вес не может быть больше 300 кг'
      }
    }
  },

  sleepQuality: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1,
      max: 10
    }
  },

  energyLevel: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1,
      max: 10
    }
  },

  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: {
        args: [0, 1000],
        msg: 'Заметки не должны превышать 1000 символов'
      }
    }
  }

}, {
  tableName: 'day_data',
  timestamps: true,
  
  indexes: [
    { 
      unique: true, 
      fields: ['userId', 'date'],
      name: 'unique_user_date'
    }
  ]
});

/**
 * Метод: получить бонус за настроение
 */
DayData.prototype.getMoodBonus = function() {
  const moodBonuses = {
    '😢': -2.0,
    '😐': 0,
    '😊': 1.0,
    '😄': 1.5,
    '🤩': 2.0
  };
  
  return moodBonuses[this.mood] || 0;
};

/**
 * Метод: получить цвет фона
 */
DayData.prototype.getBackgroundColor = function() {
  const backgrounds = {
    '😢': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    '😐': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    '😊': 'linear-gradient(135deg, #56CCF2 0%, #2F80ED 100%)',
    '😄': 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
    '🤩': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  };
  
  return backgrounds[this.mood] || backgrounds['😐'];
};

/**
 * Static метод: получить или создать данные дня
 */
DayData.getOrCreate = async function(userId, date) {
  const [dayData, created] = await this.findOrCreate({
    where: { userId, date },
    defaults: {
      userId,
      date,
      mood: '😐',
      moodText: 'Нормальное'
    }
  });
  
  return dayData;
};

/**
 * Static метод: получить тренд веса
 */
DayData.getWeightTrend = async function(userId, days = 30) {
  const data = await this.findAll({
    where: {
      userId,
      weight: { [sequelize.Sequelize.Op.ne]: null }
    },
    order: [['date', 'DESC']],
    limit: days,
    attributes: ['date', 'weight']
  });
  
  return data.reverse();
};

/**
 * Добавляем вычисляемые поля в JSON
 */
DayData.prototype.toJSON = function() {
  const values = { ...this.get() };
  values.moodBonus = this.getMoodBonus();
  values.backgroundColor = this.getBackgroundColor();
  return values;
};

module.exports = DayData;

/**
 * ПОЯСНЕНИЕ:
 * 
 * UNIQUE INDEX:
 * { unique: true, fields: ['userId', 'date'] }
 * Один пользователь может иметь только одну запись на дату
 * 
 * FLOAT - число с плавающей точкой (75.5)
 * INTEGER - целое число (8)
 * TEXT - неограниченный текст
 * 
 * findOrCreate():
 * Находит запись или создаёт новую
 * Возвращает [instance, created]
 * 
 * КАК ИСПОЛЬЗОВАТЬ:
 * 
 * const DayData = require('./models/DayData');
 * 
 * // Получить или создать
 * const dayData = await DayData.getOrCreate(1, '27.01.2026');
 * 
 * // Установить настроение
 * dayData.mood = '😊';
 * dayData.moodText = 'Хорошее';
 * dayData.weight = 75.5;
 * await dayData.save();
 * 
 * // Получить бонус
 * console.log(dayData.getMoodBonus()); // 1.0
 * 
 * // Получить цвет фона
 * console.log(dayData.getBackgroundColor());
 * 
 * // Тренд веса за 30 дней
 * const trend = await DayData.getWeightTrend(1, 30);
 * 
 * // Найти данные за дату
 * const dayData = await DayData.findOne({
 *   where: {
 *     userId: 1,
 *     date: '27.01.2026'
 *   }
 * });
 */