/**
 * LOGOUT BUTTON
 */

import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

function LogoutButton() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }}>
      <span style={{
        color: '#666',
        fontSize: '14px'
      }}>
        {user?.name || user?.email}
      </span>
      <button
        onClick={handleLogout}
        style={{
          padding: '8px 16px',
          background: '#fff',
          border: '2px solid #667eea',
          borderRadius: '8px',
          color: '#667eea',
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: '14px',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = '#667eea';
          e.target.style.color = '#fff';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = '#fff';
          e.target.style.color = '#667eea';
        }}
      >
        Выйти
      </button>
    </div>
  );
}

export default LogoutButton;