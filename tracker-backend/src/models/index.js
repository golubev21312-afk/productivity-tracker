/**
 * INDEX.JS - Регистрация всех моделей
 * 
 * Этот файл импортирует все модели и устанавливает связи между ними
 * Это важно для создания таблиц в правильном порядке
 */

const { sequelize } = require('../config/database');
const User = require('./User');
const Activity = require('./Activity');
const Goal = require('./Goal');
const DayData = require('./DayData');

// Устанавливаем связи между моделями

// User имеет много Activities
User.hasMany(Activity, {
  foreignKey: 'userId',
  as: 'activities',
  onDelete: 'CASCADE'
});
Activity.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// User имеет много Goals
User.hasMany(Goal, {
  foreignKey: 'userId',
  as: 'goals',
  onDelete: 'CASCADE'
});
Goal.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// User имеет много DayData
User.hasMany(DayData, {
  foreignKey: 'userId',
  as: 'dayData',
  onDelete: 'CASCADE'
});
DayData.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Экспортируем всё
module.exports = {
  sequelize,
  User,
  Activity,
  Goal,
  DayData
};

/**
 * ПОЯСНЕНИЕ:
 * 
 * Этот файл нужен для:
 * 1. Регистрации всех моделей
 * 2. Установки связей (relationships)
 * 3. Правильного создания таблиц
 * 
 * СВЯЗИ:
 * hasMany - "имеет много" (один ко многим)
 * belongsTo - "принадлежит" (обратная связь)
 * 
 * User.hasMany(Activity) означает:
 * - Один пользователь может иметь много активностей
 * - В таблице activities будет поле userId
 * 
 * onDelete: 'CASCADE' означает:
 * - При удалении пользователя - удалятся все его активности
 * 
 * КАК ИСПОЛЬЗОВАТЬ:
 * 
 * const { User, Activity } = require('./models');
 * 
 * // Найти пользователя с его активностями
 * const user = await User.findOne({
 *   where: { id: 1 },
 *   include: ['activities']
 * });
 */