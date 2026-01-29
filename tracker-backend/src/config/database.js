/**
 * POSTGRESQL DATABASE CONFIGURATION
 * 
 * Подключение к PostgreSQL через Sequelize ORM
 * Sequelize - это как Mongoose, но для SQL баз данных
 */

const { Sequelize } = require('sequelize');

// Создаём подключение
const sequelize = new Sequelize(
  process.env.DB_NAME,     // Имя базы данных
  process.env.DB_USER,     // Пользователь
  process.env.DB_PASSWORD, // Пароль
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false, // Отключаем логи SQL запросов (можно включить: console.log)
    
    pool: {
      max: 5,      // Максимум соединений
      min: 0,      // Минимум соединений
      acquire: 30000,
      idle: 10000
    }
  }
);

/**
 * Проверка подключения к базе данных
 */
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL подключен:', process.env.DB_HOST);
    
    // Синхронизация моделей с базой данных
    // alter: true - обновит таблицы если изменились модели
    await sequelize.sync({ alter: true });
    console.log('✅ Таблицы синхронизированы');
    
  } catch (error) {
    console.error('❌ Ошибка подключения к PostgreSQL:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };

/**
 * ПОЯСНЕНИЕ:
 * 
 * Sequelize - это ORM (Object-Relational Mapping)
 * Позволяет работать с SQL базами через JavaScript объекты
 * 
 * Вместо SQL:
 * SELECT * FROM users WHERE id = 1;
 * 
 * Пишем:
 * User.findByPk(1);
 * 
 * sequelize.sync() - создаёт таблицы в базе данных
 * на основе наших моделей (User, Activity, etc)
 * 
 * КАК ИСПОЛЬЗОВАТЬ:
 * const { connectDB } = require('./config/database');
 * connectDB();
 */
