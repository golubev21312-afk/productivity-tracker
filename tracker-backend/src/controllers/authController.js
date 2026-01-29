/**
 * AUTH CONTROLLER
 * 
 * Контроллер аутентификации - вся логика регистрации и входа
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

/**
 * Генерация JWT токена
 */
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

/**
 * @route   POST /api/auth/register
 * @desc    Регистрация нового пользователя
 * @access  Public
 */
exports.register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    console.log('📝 Попытка регистрации:', email);

    // Валидация
    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: 'Пожалуйста, заполните все поля'
      });
    }

    // Проверяем email
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Введите корректный email'
      });
    }

    // Проверяем длину пароля
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Пароль должен быть минимум 6 символов'
      });
    }

    // Проверяем существует ли пользователь
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Пользователь с таким email уже существует'
      });
    }

    // Создаём пользователя (пароль автоматически хешируется в модели)
    const user = await User.create({
      email,
      password,
      name
    });

    // Генерируем токен
    const token = generateToken(user.id);

    console.log('✅ Пользователь зарегистрирован:', user.email);

    // Отправляем ответ
    res.status(201).json({
      success: true,
      message: 'Регистрация успешна',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Ошибка регистрации:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера при регистрации',
      error: error.message
    });
  }
};

/**
 * @route   POST /api/auth/login
 * @desc    Вход пользователя
 * @access  Public
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔐 Попытка входа:', email);

    // Валидация
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Введите email и пароль'
      });
    }

    // Ищем пользователя (включаем пароль)
    const user = await User.findOne({ 
      where: { email },
      attributes: ['id', 'email', 'name', 'password', 'createdAt']
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Неверный email или пароль'
      });
    }

    // Проверяем пароль
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Неверный email или пароль'
      });
    }

    // Генерируем токен
    const token = generateToken(user.id);

    console.log('✅ Пользователь вошёл:', user.email);

    // Отправляем ответ (без пароля)
    res.json({
      success: true,
      message: 'Вход выполнен успешно',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Ошибка входа:', error.message);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера при входе',
      error: error.message
    });
  }
};

/**
 * @route   GET /api/auth/me
 * @desc    Получить текущего пользователя
 * @access  Private (требует токен)
 */
exports.getMe = async (req, res) => {
  try {
    // req.user устанавливается в middleware auth
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Ошибка получения пользователя:', error.message);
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
 * КОНТРОЛЛЕР - это функции которые обрабатывают запросы
 * 
 * register():
 * 1. Проверяет входные данные
 * 2. Проверяет существует ли email
 * 3. Создаёт пользователя (пароль хешируется автоматически)
 * 4. Генерирует JWT токен
 * 5. Возвращает токен и данные пользователя
 * 
 * login():
 * 1. Проверяет входные данные
 * 2. Находит пользователя по email
 * 3. Сравнивает пароли (через bcrypt)
 * 4. Генерирует JWT токен
 * 5. Возвращает токен и данные
 * 
 * getMe():
 * 1. Получает текущего пользователя из токена
 * 2. Возвращает его данные
 * 
 * JWT ТОКЕН содержит:
 * - userId: ID пользователя
 * - iat: время создания
 * - exp: время истечения (7 дней)
 * 
 * КАК ИСПОЛЬЗОВАТЬ ТОКЕН:
 * 
 * Клиент получает токен при регистрации/входе:
 * {
 *   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 * }
 * 
 * И отправляет его в заголовке при запросах:
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * Сервер проверяет токен и даёт доступ к приватным данным
 */