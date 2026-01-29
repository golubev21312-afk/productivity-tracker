/**
 * AUTH MIDDLEWARE
 * 
 * Middleware для проверки JWT токена
 * Защищает приватные routes от неавторизованного доступа
 */

const jwt = require('jsonwebtoken');
const { User } = require('../models');

/**
 * Middleware для проверки авторизации
 * 
 * Использование:
 * router.get('/profile', protect, (req, res) => {
 *   // req.user будет содержать данные пользователя
 * });
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Проверяем наличие токена в заголовке Authorization
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      // Извлекаем токен из "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];
    }

    // Если токена нет
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Не авторизован. Токен не предоставлен'
      });
    }

    // Проверяем токен
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Находим пользователя по ID из токена
    const user = await User.findByPk(decoded.userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }

    // Добавляем пользователя в request
    req.user = user;
    
    // Продолжаем выполнение
    next();

  } catch (error) {
    console.error('❌ Ошибка аутентификации:', error.message);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Невалидный токен'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Токен истёк. Войдите заново'
      });
    }
    
    return res.status(401).json({
      success: false,
      message: 'Не авторизован'
    });
  }
};

module.exports = { protect };

/**
 * ПОЯСНЕНИЕ:
 * 
 * Middleware - это функция между запросом и ответом
 * 
 * protect() делает:
 * 1. Извлекает токен из заголовка Authorization
 * 2. Проверяет токен через jwt.verify()
 * 3. Извлекает userId из токена
 * 4. Находит пользователя в БД
 * 5. Добавляет пользователя в req.user
 * 6. Вызывает next() - переход к следующему обработчику
 * 
 * Если что-то не так - возвращает 401 (Unauthorized)
 * 
 * ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ:
 * 
 * // Публичный route (без токена)
 * router.post('/login', authController.login);
 * 
 * // Приватный route (требует токен)
 * router.get('/profile', protect, profileController.getProfile);
 * 
 * // Приватный route с доступом к req.user
 * router.get('/activities', protect, (req, res) => {
 *   console.log(req.user.id); // ID пользователя из токена
 *   console.log(req.user.email); // Email пользователя
 * });
 * 
 * КАК КЛИЕНТ ОТПРАВЛЯЕТ ТОКЕН:
 * 
 * fetch('http://localhost:3001/api/profile', {
 *   headers: {
 *     'Authorization': 'Bearer ' + token
 *   }
 * })
 * 
 * ОШИБКИ:
 * - JsonWebTokenError: токен невалидный
 * - TokenExpiredError: токен истёк (прошло 7 дней)
 * - No token: токен не отправлен
 */