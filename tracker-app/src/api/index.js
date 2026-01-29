/**
 * API SERVICES INDEX
 * 
 * Главный файл для экспорта всех сервисов
 */

export { default as authService } from './authService';
export { default as activityService } from './activityService';
export { goalService, dayDataService, statsService } from './otherServices';

// Экспортируем конфигурацию
export { API_BASE_URL, API_ENDPOINTS } from './config';

/**
 * ИСПОЛЬЗОВАНИЕ В КОМПОНЕНТАХ:
 * 
 * import { authService, activityService, goalService } from './api';
 * 
 * // Вход
 * const data = await authService.login(email, password);
 * 
 * // Создать активность
 * const activity = await activityService.create({
 *   date: '29.01.2026',
 *   type: 'good',
 *   startTime: '14:00',
 *   endTime: '16:00',
 *   category: 'Работа',
 *   action: 'Программирование'
 * });
 * 
 * // Получить статистику дня
 * const stats = await statsService.getDaySummary('29.01.2026');
 */
