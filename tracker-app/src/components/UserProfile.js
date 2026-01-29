import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

function UserProfile({ userData, onSaveUserData }) {
  const { user } = useAuth(); // Берём имя отсюда!
  const [weight, setWeight] = useState('');
  const [selectedMood, setSelectedMood] = useState('');
  const [selectedMoodText, setSelectedMoodText] = useState('');

  // Обновляем state когда приходят данные
  useEffect(() => {
    if (userData) {
      setWeight(userData.weight || '');
      setSelectedMood(userData.mood || '');
      setSelectedMoodText(userData.moodText || '');
    }
  }, [userData]);

  const moods = [
    { emoji: '😢', text: 'Плохое' },
    { emoji: '😐', text: 'Нормальное' },
    { emoji: '😊', text: 'Хорошее' },
    { emoji: '😄', text: 'Отличное' },
    { emoji: '🤩', text: 'Супер!' },
  ];

  const handleMoodSelect = (emoji, text) => {
    setSelectedMood(emoji);
    setSelectedMoodText(text);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveUserData({
      weight,
      mood: selectedMood,
      moodText: selectedMoodText
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>👤 Персональные данные</h2>

      <form onSubmit={handleSubmit}>
        {/* Имя - только показываем, не редактируем */}
        <div style={styles.userInfo}>
          <div style={styles.userIcon}>👤</div>
          <div>
            <div style={styles.userName}>{user?.name || user?.email || 'Пользователь'}</div>
            <div style={styles.userEmail}>{user?.email}</div>
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>⚖️ Вес (кг):</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Текущий вес"
            step="0.1"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>😊 Настроение:</label>
          <div style={styles.moodOptions}>
            {moods.map(mood => (
              <div
                key={mood.emoji}
                onClick={() => handleMoodSelect(mood.emoji, mood.text)}
                style={{
                  ...styles.moodOption,
                  ...(selectedMood === mood.emoji ? styles.moodOptionSelected : {})
                }}
              >
                <span style={styles.moodEmoji}>{mood.emoji}</span>
                <small style={styles.moodText}>{mood.text}</small>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" style={styles.submitBtn}>
          💾 Сохранить данные
        </button>
      </form>

      {/* Отображение текущих данных */}
      {(weight || selectedMood) && (
        <div style={styles.currentData}>
          <div style={styles.currentDataTitle}>💾 Сохраненные данные сегодня:</div>
          <div style={styles.dataGrid}>
            {weight && (
              <div style={styles.dataItem}>
                <span style={styles.dataEmoji}>⚖️</span>
                <span><strong>Вес:</strong> {weight} кг</span>
              </div>
            )}
            {selectedMood && (
              <div style={styles.dataItem}>
                <span style={styles.dataEmoji}>{selectedMood}</span>
                <span><strong>Настроение:</strong> {selectedMoodText}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '15px',
    border: '1px solid #e9ecef',
  },
  title: {
    color: '#2d3436',
    marginBottom: '15px',
    paddingBottom: '8px',
    borderBottom: '2px solid #405DE6',
    fontSize: '1.3em',
    margin: '0 0 15px 0',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px',
    background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
    borderRadius: '12px',
    marginBottom: '20px',
    borderLeft: '4px solid #2196f3',
  },
  userIcon: {
    fontSize: '2.5em',
  },
  userName: {
    fontSize: '1.2em',
    fontWeight: 'bold',
    color: '#1565c0',
  },
  userEmail: {
    fontSize: '0.85em',
    color: '#636e72',
    marginTop: '2px',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '600',
    color: '#2d3436',
    fontSize: '0.9em',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #dfe6e9',
    borderRadius: '10px',
    fontSize: '14px',
    background: 'white',
    boxSizing: 'border-box',
  },
  moodOptions: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '10px',
    marginTop: '10px',
  },
  moodOption: {
    padding: '10px',
    textAlign: 'center',
    border: '2px solid #dfe6e9',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '0.9em',
    background: 'white',
  },
  moodOptionSelected: {
    borderColor: '#405DE6',
    background: '#e3f2fd',
    boxShadow: '0 2px 8px rgba(64, 93, 230, 0.2)',
  },
  moodEmoji: {
    fontSize: '1.6em',
    display: 'block',
    marginBottom: '5px',
  },
  moodText: {
    fontSize: '0.85em',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #405DE6 0%, #5851DB 100%)',
    color: 'white',
    padding: '14px 20px',
    border: 'none',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
    marginTop: '5px',
  },
  currentData: {
    marginTop: '20px',
    padding: '15px',
    background: 'linear-gradient(135deg, #fff9c4 0%, #ffecb3 100%)',
    borderRadius: '12px',
    borderLeft: '4px solid #ffc107',
  },
  currentDataTitle: {
    fontSize: '1em',
    marginBottom: '12px',
    color: '#856404',
    fontWeight: '600',
  },
  dataGrid: {
    display: 'grid',
    gap: '10px',
  },
  dataItem: {
    background: 'white',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '0.9em',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  dataEmoji: {
    fontSize: '1.4em',
  },
};

export default UserProfile;