/**
 * ACTIVITY MODEL (ИСПРАВЛЕННАЯ - без русских enum)
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Activity = sequelize.define('Activity', {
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

  type: {
    type: DataTypes.STRING, // Убрали ENUM
    allowNull: false,
    validate: {
      isIn: [['good', 'bad']]
    }
  },

  // === ДЛЯ ПОЛЕЗНЫХ АКТИВНОСТЕЙ ===
  
  startTime: {
    type: DataTypes.STRING,
    allowNull: true
  },

  endTime: {
    type: DataTypes.STRING,
    allowNull: true
  },

  duration: {
    type: DataTypes.FLOAT,
    allowNull: true,
    defaultValue: 0
  },

  category: {
    type: DataTypes.STRING, // Убрали ENUM
    allowNull: true
  },

  action: {
    type: DataTypes.STRING,
    allowNull: true
  },

  // === ДЛЯ ВРЕДНЫХ ПРИВЫЧЕК ===

  habit: {
    type: DataTypes.STRING, // Убрали ENUM
    allowNull: true
  },

  details: {
    type: DataTypes.TEXT,
    allowNull: true
  }

}, {
  tableName: 'activities',
  timestamps: true,
  
  hooks: {
    beforeSave: (activity) => {
      if (activity.type === 'good' && activity.startTime && activity.endTime) {
        const [startH, startM] = activity.startTime.split(':').map(Number);
        const [endH, endM] = activity.endTime.split(':').map(Number);
        
        const startMinutes = startH * 60 + startM;
        let endMinutes = endH * 60 + endM;
        
        if (endMinutes < startMinutes) {
          endMinutes += 24 * 60;
        }
        
        activity.duration = (endMinutes - startMinutes) / 60;
      }
    }
  },
  
  indexes: [
    { fields: ['userId'] },
    { fields: ['date'] },
    { fields: ['userId', 'date'] }
  ]
});

// Метод для подсчёта баллов
Activity.prototype.getScore = function() {
  const categoryWeights = {
    'Работа': 2.0,
    'Саморазвитие': 2.0,
    'Обучение': 2.0,
    'Здоровье': 1.5,
    'Полезное': 1.5,
    'Питание': 0.5,
    'Отдых': 0.3,
    'Сон': 0.7,
    'Социальное': 0.8
  };

  const badHabitWeights = {
    'Курение': -3.0,
    'Алкоголь': -2.5,
    'Сладкое': -1.0,
    'Фастфуд': -2.0,
    'Прокрастинация': -1.5,
    'Соцсети': -1.0,
    'Поздний сон': -1.5
  };

  if (this.type === 'good') {
    const baseScore = categoryWeights[this.category] || 0.5;
    return baseScore * (this.duration || 1);
  } else {
    return badHabitWeights[this.habit] || -1.0;
  }
};

// Добавляем score в JSON
Activity.prototype.toJSON = function() {
  const values = { ...this.get() };
  values.score = this.getScore();
  return values;
};

module.exports = Activity;

/**
 * ИСПРАВЛЕНО:
 * 
 * ПРОБЛЕМА:
 * PostgreSQL enum не поддерживает русские символы правильно
 * Появляются ошибки: "invalid input value for enum"
 * 
 * РЕШЕНИЕ:
 * Заменили все ENUM на обычные STRING
 * Валидация теперь делается в коде, а не в БД
 * 
 * Теперь можно писать любые русские слова:
 * - category: "Работа", "Здоровье", "Обучение"
 * - habit: "Курение", "Алкоголь"
 * 
 * После замены файла нужно:
 * 1. Остановить сервер
 * 2. Удалить старую таблицу activities в pgAdmin
 * 3. Запустить сервер - таблица создастся заново
 */