/**
 * GOAL MODEL (PostgreSQL + Sequelize)
 * 
 * Модель ежедневных целей
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Goal = sequelize.define('Goal', {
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

  text: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Текст цели не может быть пустым'
      },
      len: {
        args: [1, 200],
        msg: 'Текст цели должен быть от 1 до 200 символов'
      }
    }
  },

  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }

}, {
  tableName: 'goals',
  timestamps: true,
  
  indexes: [
    { fields: ['userId'] },
    { fields: ['date'] },
    { fields: ['userId', 'date'] }
  ]
});

/**
 * Метод для получения бонуса за цель
 */
Goal.prototype.getBonus = function() {
  return this.completed ? 0.5 : 0;
};

/**
 * Static метод: получить статистику целей за дату
 */
Goal.getStats = async function(userId, date) {
  const goals = await this.findAll({ where: { userId, date } });
  
  const total = goals.length;
  const completed = goals.filter(g => g.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { total, completed, percentage };
};

/**
 * Добавляем bonus в JSON
 */
Goal.prototype.toJSON = function() {
  const values = { ...this.get() };
  values.bonus = this.getBonus();
  return values;
};

module.exports = Goal;

/**
 * ПОЯСНЕНИЕ:
 * 
 * STRING(200) - VARCHAR с максимальной длиной 200
 * BOOLEAN - true/false
 * 
 * defaultValue - значение по умолчанию
 * 
 * Static методы:
 * Goal.getStats() - вызываем на модели, не на экземпляре
 * 
 * Instance методы:
 * goal.getBonus() - вызываем на конкретной цели
 * 
 * КАК ИСПОЛЬЗОВАТЬ:
 * 
 * const Goal = require('./models/Goal');
 * 
 * // Создать цель
 * const goal = await Goal.create({
 *   userId: 1,
 *   date: '27.01.2026',
 *   text: 'Сделать зарядку',
 *   completed: false
 * });
 * 
 * // Отметить как выполненную
 * goal.completed = true;
 * await goal.save();
 * 
 * // Получить все цели за дату
 * const goals = await Goal.findAll({
 *   where: {
 *     userId: 1,
 *     date: '27.01.2026'
 *   }
 * });
 * 
 * // Получить статистику
 * const stats = await Goal.getStats(1, '27.01.2026');
 * console.log(stats); // { total: 5, completed: 3, percentage: 60 }
 * 
 * // Подсчитать общий бонус
 * const totalBonus = goals.reduce((sum, g) => sum + g.getBonus(), 0);
 */
