/**
 * MAIN SERVER - ФИНАЛЬНАЯ ВЕРСИЯ
 * 
 * Полноценный бэкенд для трекера продуктивности
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/database');
const models = require('./models');

const app = express();

connectDB();

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

// Логирование
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  next();
});

// Главная
app.get('/', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Productivity Tracker API',
    version: '1.0.0',
    status: 'Production Ready ✅',
    endpoints: {
      health: '/health',
      api: '/api',
      auth: '/api/auth',
      activities: '/api/activities',
      goals: '/api/goals',
      daydata: '/api/daydata',
      stats: '/api/stats'
    }
  });
});

// Health
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Сервер работает отлично! 🚀',
    database: 'PostgreSQL',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API info
app.get('/api', (req, res) => {
  res.json({
    success: true,
    version: '1.0.0',
    database: 'PostgreSQL + Sequelize',
    features: [
      '✅ Аутентификация (JWT)',
      '✅ Активности (полезные и вредные)',
      '✅ Цели с отслеживанием',
      '✅ Настроение и вес',
      '✅ Полная статистика'
    ],
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me'
      },
      activities: {
        create: 'POST /api/activities',
        getAll: 'GET /api/activities',
        getByDate: 'GET /api/activities/:date',
        update: 'PUT /api/activities/:id',
        delete: 'DELETE /api/activities/:id'
      },
      goals: {
        create: 'POST /api/goals',
        getAll: 'GET /api/goals',
        getByDate: 'GET /api/goals/:date',
        toggle: 'PUT /api/goals/:id/toggle',
        update: 'PUT /api/goals/:id',
        delete: 'DELETE /api/goals/:id'
      },
      daydata: {
        set: 'POST /api/daydata',
        get: 'GET /api/daydata/:date',
        getAll: 'GET /api/daydata/all',
        setMood: 'PUT /api/daydata/:date/mood',
        setWeight: 'PUT /api/daydata/:date/weight',
        weightTrend: 'GET /api/daydata/weight/trend'
      },
      stats: {
        overview: 'GET /api/stats/overview',
        day: 'GET /api/stats/day/:date',
        calendar: 'GET /api/stats/calendar/:month',
        trends: 'GET /api/stats/trends?days=7'
      }
    }
  });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/goals', require('./routes/goals'));
app.use('/api/daydata', require('./routes/daydata'));
app.use('/api/stats', require('./routes/stats'));

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.url,
    availableEndpoints: '/api'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    success: false,
    message: err.message
  });
});

// Start
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('🎉 ========================================');
  console.log('🎉 PRODUCTIVITY TRACKER API - ГОТОВ!');
  console.log('🎉 ========================================');
  console.log('');
  console.log(`✅ Сервер: http://localhost:${PORT}`);
  console.log(`📖 Документация: http://localhost:${PORT}/api`);
  console.log('');
  console.log('📦 Модули:');
  console.log('   🔐 Auth: /api/auth');
  console.log('   📝 Activities: /api/activities');
  console.log('   🎯 Goals: /api/goals');
  console.log('   😊 DayData: /api/daydata');
  console.log('   📊 Stats: /api/stats');
  console.log('');
  console.log('🚀 Всё готово к работе!');
  console.log('========================================');
  console.log('');
});

module.exports = app;