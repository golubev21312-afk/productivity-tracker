/**
 * AUTH API SERVICE
 * 
 * Сервис для работы с аутентификацией
 */

import { API_BASE_URL, API_ENDPOINTS, DEFAULT_HEADERS, handleResponse, handleError } from './config';

class AuthService {
  /**
   * Регистрация нового пользователя
   */
  async register(email, password, name) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.auth.register}`, {
        method: 'POST',
        headers: DEFAULT_HEADERS,
        body: JSON.stringify({ email, password, name })
      });
      
      const data = await handleResponse(response);
      
      // Сохраняем токен и пользователя
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Вход пользователя
   */
  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.auth.login}`, {
        method: 'POST',
        headers: DEFAULT_HEADERS,
        body: JSON.stringify({ email, password })
      });
      
      const data = await handleResponse(response);
      
      // Сохраняем токен и пользователя
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Выход пользователя
   */
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
  
  /**
   * Получить текущего пользователя
   */
  async getCurrentUser() {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        throw new Error('Нет токена');
      }
      
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.auth.me}`, {
        headers: {
          ...DEFAULT_HEADERS,
          Authorization: `Bearer ${token}`
        }
      });
      
      const data = await handleResponse(response);
      
      // Обновляем пользователя в localStorage
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Проверка авторизации
   */
  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
  
  /**
   * Получить токен
   */
  getToken() {
    return localStorage.getItem('token');
  }
  
  /**
   * Получить пользователя из localStorage
   */
  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}

export default new AuthService();
