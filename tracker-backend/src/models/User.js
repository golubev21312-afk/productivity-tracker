/**
 * USER MODEL (PostgreSQL + Sequelize)
 * 
 * Модель пользователя для PostgreSQL
 */

const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  // ID (автоматически создаётся)
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  // Email
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: {
        msg: 'Введите валидный email'
      }
    }
  },

  // Пароль (будет хешироваться)
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: {
        args: [6, 100],
        msg: 'Пароль должен быть минимум 6 символов'
      }
    }
  },

  // Имя
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: {
        args: [1, 50],
        msg: 'Имя должно быть от 1 до 50 символов'
      }
    }
  },

  // Аватар (опционально)
  avatar: {
    type: DataTypes.STRING,
    allowNull: true
  }

}, {
  tableName: 'users',
  timestamps: true, // Автоматически создаст createdAt и updatedAt
  
  // Хуки (hooks) - выполняются автоматически
  hooks: {
    // Перед созданием пользователя - хешируем пароль
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
    
    // Перед обновлением - хешируем пароль если он изменился
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    }
  }
});

/**
 * Метод для проверки пароля
 */
User.prototype.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Метод для получения данных без пароля
 */
User.prototype.toJSON = function() {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;

/**
 * ПОЯСНЕНИЕ:
 * 
 * ОТЛИЧИЯ ОТ MONGODB:
 * 
 * MongoDB (Mongoose):
 * - Документы (гибкая структура)
 * - _id (строка)
 * - Нет строгих типов
 * 
 * PostgreSQL (Sequelize):
 * - Строки в таблицах (строгая структура)
 * - id (число, autoIncrement)
 * - Строгие типы (STRING, INTEGER, BOOLEAN)
 * 
 * ТИПЫ ДАННЫХ:
 * - DataTypes.STRING - VARCHAR(255)
 * - DataTypes.INTEGER - INTEGER
 * - DataTypes.BOOLEAN - BOOLEAN
 * - DataTypes.DATE - TIMESTAMP
 * - DataTypes.TEXT - TEXT (неограниченный текст)
 * 
 * ВАЛИДАЦИЯ:
 * - isEmail - проверка email
 * - len: [min, max] - длина строки
 * - allowNull: false - обязательное поле
 * 
 * HOOKS:
 * - beforeCreate - перед созданием
 * - beforeUpdate - перед обновлением
 * - afterCreate - после создания
 * - и т.д.
 * 
 * КАК ИСПОЛЬЗОВАТЬ:
 * 
 * const User = require('./models/User');
 * 
 * // Создать пользователя
 * const user = await User.create({
 *   email: 'test@example.com',
 *   password: '123456',
 *   name: 'Test User'
 * });
 * 
 * // Найти пользователя
 * const user = await User.findOne({ where: { email: 'test@example.com' } });
 * 
 * // Проверить пароль
 * const isMatch = await user.matchPassword('123456');
 * 
 * // Обновить
 * user.name = 'New Name';
 * await user.save();
 * 
 * // Удалить
 * await user.destroy();
 */
