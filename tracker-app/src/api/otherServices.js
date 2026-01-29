/**
 * GOALS, DAYDATA, STATS API SERVICES
 */

import { API_BASE_URL, API_ENDPOINTS, getAuthHeaders, handleResponse, handleError } from './config';

// ===== GOALS SERVICE =====
class GoalService {
  async create(goalData) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.goals.base}`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(goalData)
      });
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.goals.base}`, {
        headers: getAuthHeaders()
      });
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getByDate(date) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.goals.byDate(date)}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async toggle(id) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.goals.toggle(id)}`,
        {
          method: 'PUT',
          headers: getAuthHeaders()
        }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async update(id, updates) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.goals.byId(id)}`,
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
  
  async delete(id) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.goals.byId(id)}`,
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

// ===== DAYDATA SERVICE =====
class DayDataService {
  async set(dayData) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.dayData.base}`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(dayData)
      });
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async get(date) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.dayData.byDate(date)}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getAll() {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.dayData.all}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async setMood(date, mood, moodText) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.dayData.mood(date)}`,
        {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify({ mood, moodText })
        }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async setWeight(date, weight) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.dayData.weight(date)}`,
        {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify({ weight })
        }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getWeightTrend(days = 30) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.dayData.weightTrend}?days=${days}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
}

// ===== STATS SERVICE =====
class StatsService {
  async getOverview() {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.stats.overview}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getDaySummary(date) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.stats.day(date)}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getCalendar(month) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.stats.calendar(month)}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
  
  async getTrends(days = 7) {
    try {
      const response = await fetch(
        `${API_BASE_URL}${API_ENDPOINTS.stats.trends}?days=${days}`,
        { headers: getAuthHeaders() }
      );
      return await handleResponse(response);
    } catch (error) {
      return handleError(error);
    }
  }
}

export const goalService = new GoalService();
export const dayDataService = new DayDataService();
export const statsService = new StatsService();
