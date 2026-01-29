/**
 * API CONFIGURATION
 * 
 * Базовая конфигурация для подключения к бэкенду
 */

// Базовый URL бэкенда
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Endpoints
export const API_ENDPOINTS = {
  // Auth
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    me: '/auth/me'
  },
  
  // Activities
  activities: {
    base: '/activities',
    byDate: (date) => `/activities/${date}`,
    byId: (id) => `/activities/${id}`
  },
  
  // Goals
  goals: {
    base: '/goals',
    byDate: (date) => `/goals/${date}`,
    byId: (id) => `/goals/${id}`,
    toggle: (id) => `/goals/${id}/toggle`
  },
  
  // DayData
  dayData: {
    base: '/daydata',
    byDate: (date) => `/daydata/${date}`,
    all: '/daydata/all',
    mood: (date) => `/daydata/${date}/mood`,
    weight: (date) => `/daydata/${date}/weight`,
    weightTrend: '/daydata/weight/trend'
  },
  
  // Stats
  stats: {
    overview: '/stats/overview',
    day: (date) => `/stats/day/${date}`,
    calendar: (month) => `/stats/calendar/${month}`,
    trends: '/stats/trends'
  }
};

// Настройки по умолчанию для fetch
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8'
};

/**
 * Получить заголовки с токеном
 */
export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    ...DEFAULT_HEADERS,
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

/**
 * Обработка ответа API
 */
export const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'Ошибка API');
  }
  
  return data;
};

/**
 * Обработка ошибок
 */
export const handleError = (error) => {
  console.error('API Error:', error);
  
  if (error.message.includes('401') || error.message.includes('Не авторизован')) {
    // Токен истёк - очищаем и редиректим на логин
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
  
  throw error;
};
