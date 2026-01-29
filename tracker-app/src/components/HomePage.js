/**
 * SIMPLE HOME PAGE
 * 
 * Простая главная страница с кнопкой выхода
 * (можно заменить на ваш существующий DayAnalysis)
 */

import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      padding: '40px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '40px',
        padding: '20px',
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div>
          <h1 style={{ margin: '0 0 8px 0', color: '#1a1a1a' }}>
            Трекер Продуктивности
          </h1>
          <p style={{ margin: 0, color: '#666' }}>
            Привет, {user?.name || user?.email}! 👋
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            background: '#fff',
            border: '2px solid #667eea',
            borderRadius: '8px',
            color: '#667eea',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => {
            e.target.style.background = '#667eea';
            e.target.style.color = 'white';
          }}
          onMouseOut={(e) => {
            e.target.style.background = '#fff';
            e.target.style.color = '#667eea';
          }}
        >
          Выйти
        </button>
      </header>

      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h2>🎉 Авторизация работает!</h2>
        <p style={{ color: '#666', marginTop: '16px' }}>
          API подключен и готов к использованию
        </p>
        <p style={{ color: '#666' }}>
          Теперь можете интегрировать ваши компоненты (ActivityForm, DayAnalysis, и т.д.)
        </p>
        
        <div style={{
          marginTop: '32px',
          padding: '20px',
          background: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'left'
        }}>
          <h3>Данные пользователя:</h3>
          <pre style={{ 
            background: '#fff', 
            padding: '16px', 
            borderRadius: '8px',
            overflow: 'auto'
          }}>
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default HomePage;