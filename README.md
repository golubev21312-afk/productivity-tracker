# 📊 Productivity Tracker

**Трекер продуктивности** - полноценное веб-приложение для отслеживания активностей, целей и анализа продуктивности.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)

## 🎯 Возможности

- ✅ **Отслеживание активностей** - фиксируйте все свои дела в течение дня
- 📊 **Анализ продуктивности** - получайте детальную статистику и рекомендации
- 🎯 **Управление целями** - ставьте и отслеживайте выполнение целей
- 📅 **Календарь** - просматривайте историю за любой день
- 👤 **Профиль пользователя** - отслеживайте настроение и вес
- 🔒 **Аутентификация** - безопасный вход с JWT токенами
- 💾 **Экспорт данных** - сохраняйте отчёты в JSON и TXT

## 🏗️ Архитектура

Проект состоит из двух частей:

- **Backend** (`tracker-backend/`) - REST API на Node.js + Express + PostgreSQL
- **Frontend** (`tracker-app/`) - React приложение с современным UI

## 🚀 Быстрый старт

### Требования

- Node.js 18+
- PostgreSQL 14+
- npm или yarn

### Установка

1. **Клонируйте репозиторий:**
```bash
git clone https://github.com/your-username/productivity-tracker.git
cd productivity-tracker
```

2. **Установите зависимости для бэкенда:**
```bash
cd tracker-backend
npm install
```

3. **Настройте базу данных:**
```bash
# Создайте базу данных PostgreSQL
createdb productivity_tracker

# Создайте файл .env
cp .env.example .env
# Отредактируйте .env и укажите ваши настройки БД
```

4. **Запустите бэкенд:**
```bash
npm run dev
# Сервер запустится на http://localhost:3001
```

5. **Установите зависимости для фронтенда (в новом терминале):**
```bash
cd tracker-app
npm install
```

6. **Создайте .env для фронтенда:**
```bash
# tracker-app/.env
REACT_APP_API_URL=http://localhost:3001/api
```

7. **Запустите фронтенд:**
```bash
npm start
# Откроется http://localhost:3000
```

## 📖 Документация

- [Backend API Documentation](./tracker-backend/README.md)
- [Frontend Documentation](./tracker-app/README.md)
- [API Endpoints](./docs/API.md)

## 🔑 Тестовый аккаунт

Для быстрого тестирования используйте:
- **Email:** test@test.com
- **Пароль:** 123456

## 📸 Скриншоты

### Главная страница
![Dashboard](./docs/screenshots/dashboard.png)

### Календарь
![Calendar](./docs/screenshots/calendar.png)

### Анализ дня
![Analysis](./docs/screenshots/analysis.png)

## 🛠️ Технологии

### Backend
- Node.js + Express
- PostgreSQL + Sequelize ORM
- JWT аутентификация
- bcryptjs для хеширования паролей

### Frontend
- React 18
- React Router для навигации
- Context API для state management
- Адаптивный дизайн

## 📂 Структура проекта

```
productivity-tracker/
├── tracker-backend/          # Backend (Node.js API)
│   ├── models/              # Модели БД (Sequelize)
│   ├── routes/              # API маршруты
│   ├── middleware/          # Middleware (auth)
│   ├── config/              # Конфигурация
│   └── server.js            # Точка входа
│
├── tracker-app/             # Frontend (React)
│   ├── src/
│   │   ├── api/            # API сервисы
│   │   ├── components/     # React компоненты
│   │   ├── contexts/       # Context providers
│   │   └── pages/          # Страницы (Login/Register)
│   └── public/
│
├── docs/                    # Документация
├── .gitignore
└── README.md
```

## 🔐 Переменные окружения

### Backend (.env)
```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=productivity_tracker
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key_here
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 📊 API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `POST /api/auth/logout` - Выход

### Активности
- `GET /api/activities?date=DD.MM.YYYY` - Получить активности
- `POST /api/activities` - Создать активность
- `DELETE /api/activities/:id` - Удалить активность

### Цели
- `GET /api/goals?date=DD.MM.YYYY` - Получить цели
- `POST /api/goals` - Создать цель
- `PUT /api/goals/:id` - Обновить цель
- `DELETE /api/goals/:id` - Удалить цель

[Полная документация API](./docs/API.md)

## 🤝 Участие в разработке

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📝 Лицензия

Этот проект распространяется под лицензией MIT. См. файл `LICENSE` для деталей.

## 👨‍💻 Автор

Ваше имя - [GitHub](https://github.com/your-username)

## 🙏 Благодарности

- React community
- Express.js team
- PostgreSQL developers

## 📧 Контакты

- Email: your.email@example.com
- Telegram: @your_telegram

---

⭐ Если проект вам понравился, поставьте звезду на GitHub!
