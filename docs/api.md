# 📚 API Documentation

## Базовый URL

```
http://localhost:3001/api
```

## Аутентификация

Все защищённые эндпоинты требуют JWT токен в заголовке:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔐 Аутентификация

### Регистрация

**POST** `/auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "Пользователь зарегистрирован",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Вход

**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Успешный вход",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 📊 Активности

### Получить активности за день

**GET** `/activities?date=29.01.2026`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200):**
```json
{
  "activities": [
    {
      "id": 1,
      "userId": 1,
      "date": "29.01.2026",
      "startTime": "09:00",
      "endTime": "12:00",
      "category": "Работа",
      "action": "Программирование",
      "duration": 3.0,
      "type": "good",
      "createdAt": "2026-01-29T06:00:00.000Z"
    }
  ]
}
```

### Создать активность

**POST** `/activities`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Body:**
```json
{
  "date": "29.01.2026",
  "startTime": "14:00",
  "endTime": "15:30",
  "category": "Здоровье",
  "action": "Тренировка",
  "type": "good"
}
```

**Response (201):**
```json
{
  "message": "Активность создана",
  "activity": {
    "id": 2,
    "userId": 1,
    "date": "29.01.2026",
    "startTime": "14:00",
    "endTime": "15:30",
    "category": "Здоровье",
    "action": "Тренировка",
    "duration": 1.5,
    "type": "good"
  }
}
```

### Удалить активность

**DELETE** `/activities/:id`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200):**
```json
{
  "message": "Активность удалена"
}
```

---

## 🎯 Цели

### Получить цели за день

**GET** `/goals?date=29.01.2026`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200):**
```json
{
  "goals": [
    {
      "id": 1,
      "userId": 1,
      "date": "29.01.2026",
      "text": "Прочитать 30 страниц",
      "completed": false,
      "createdAt": "2026-01-29T06:00:00.000Z"
    }
  ]
}
```

### Создать цель

**POST** `/goals`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Body:**
```json
{
  "date": "29.01.2026",
  "text": "Сделать зарядку",
  "completed": false
}
```

**Response (201):**
```json
{
  "message": "Цель создана",
  "goal": {
    "id": 2,
    "userId": 1,
    "date": "29.01.2026",
    "text": "Сделать зарядку",
    "completed": false
  }
}
```

### Обновить цель

**PUT** `/goals/:id`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Body:**
```json
{
  "completed": true
}
```

**Response (200):**
```json
{
  "message": "Цель обновлена",
  "goal": {
    "id": 2,
    "completed": true
  }
}
```

### Удалить цель

**DELETE** `/goals/:id`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200):**
```json
{
  "message": "Цель удалена"
}
```

---

## 📅 Данные дня (DayData)

### Получить данные дня

**GET** `/day-data?date=29.01.2026`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200):**
```json
{
  "dayData": {
    "id": 1,
    "userId": 1,
    "date": "29.01.2026",
    "mood": "😊",
    "moodText": "Хорошее",
    "weight": 75.5
  }
}
```

### Установить данные дня

**POST** `/day-data`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Body:**
```json
{
  "date": "29.01.2026",
  "mood": "😄",
  "moodText": "Отличное",
  "weight": 75.0
}
```

**Response (200):**
```json
{
  "message": "Данные сохранены",
  "dayData": {
    "id": 1,
    "userId": 1,
    "date": "29.01.2026",
    "mood": "😄",
    "moodText": "Отличное",
    "weight": 75.0
  }
}
```

---

## 📈 Статистика

### Получить сводку дня

**GET** `/stats/day-summary?date=29.01.2026`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200):**
```json
{
  "summary": {
    "date": "29.01.2026",
    "activityScore": 15.5,
    "goalScore": 3.0,
    "moodBonus": 2.0,
    "totalScore": 20.5,
    "activitiesCount": 8,
    "goalsCompleted": 3,
    "goalsTotal": 5
  }
}
```

---

## ❌ Коды ошибок

| Код | Описание |
|-----|----------|
| 400 | Неверный запрос (отсутствуют обязательные поля) |
| 401 | Не авторизован (неверный токен) |
| 403 | Доступ запрещён |
| 404 | Ресурс не найден |
| 500 | Внутренняя ошибка сервера |

**Пример ответа с ошибкой:**
```json
{
  "error": "Токен не предоставлен"
}
```

---

## 🧪 Примеры использования

### cURL

```bash
# Регистрация
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456"}'

# Получить активности
curl -X GET "http://localhost:3001/api/activities?date=29.01.2026" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### JavaScript (Fetch)

```javascript
// Создать активность
const response = await fetch('http://localhost:3001/api/activities', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token
  },
  body: JSON.stringify({
    date: '29.01.2026',
    startTime: '10:00',
    endTime: '12:00',
    category: 'Работа',
    action: 'Программирование',
    type: 'good'
  })
});

const data = await response.json();
```

---

## 🔄 Версионирование

Текущая версия API: **v1**

При изменении API версия будет обновлена.