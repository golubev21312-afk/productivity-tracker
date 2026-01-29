/**
 * APP.JS - ОБНОВЛЁННЫЙ
 * 
 * Главный файл приложения с роутингом и авторизацией
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ProtectedRoute from './components/ProtectedRoute';
import DayAnalysis from './components/DayAnalysis';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            {/* Публичные роуты */}
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />

            {/* Защищённые роуты */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <DayAnalysis />
                </ProtectedRoute>
              } 
            />

            {/* Редирект на главную для всех остальных путей */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;