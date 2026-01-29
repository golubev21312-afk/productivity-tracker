/**
 * ACTIVITIES API SERVICE
 */

import { API_BASE_URL, API_ENDPOINTS, getAuthHeaders, handleResponse, handleError } from './config';

class ActivityService {
  /**
   * Создать активность
   */
  async create(activityData) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.activities.base}`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(activityData)
      });
      
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Получить все активности
   */
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.activities.base}`, {
        headers: getAuthHeaders()
      });
      
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Получить активности за дату
   */
  async getByDate(date) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.activities.byDate(date)}`,
        { headers: getAuthHeaders() }
      );
      
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Получить одну активность
   */
  async getById(id) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.activities.byId(id)}`,
        { headers: getAuthHeaders() }
      );
      
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Обновить активность
   */
  async update(id, updates) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.activities.byId(id)}`,
        {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify(updates)
        }
      );
      
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  /**
   * Удалить активность
   */
  async delete(id) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.activities.byId(id)}`,
        {
          method: 'DELETE',
          headers: getAuthHeaders()
        }
      );
      
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
}

export default new ActivityService();
