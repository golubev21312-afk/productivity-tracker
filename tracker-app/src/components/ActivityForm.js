import { useState, useEffect } from 'react';
import { AnimatedIcon } from './Icons';

function ActivityForm({ onAddActivity, isLocked }) {
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [category, setCategory] = useState('Работа');

  useEffect(() => {
    setCurrentTime();
  }, []);

  const setCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    setStartTime(`${hours}:${minutes}`);
  };

  const setEndTimeNow = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    setEndTime(`${hours}:${minutes}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!startTime) {
      alert('Укажите время начала!');
      return;
    }

    const duration = calculateDuration(startTime, endTime || startTime);
    
    // Название активности = категория
    const activity = {
      id: Date.now(),
      startTime,
      endTime: endTime || startTime,
      action: category, // Используем категорию как название
      category,
      type: 'good',
      duration
    };

    onAddActivity(activity);
    setEndTime('');
    setCurrentTime();
  };

  const calculateDuration = (start, end) => {
    const [startH, startM] = start.split(':').map(Number);
    const [endH, endM] = end.split(':').map(Number);
    
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    
    let diff = endMinutes - startMinutes;
    if (diff < 0) diff += 24 * 60;
    
    return diff / 60;
  };

  const categoryWeights = {
    'Работа': 2.0, 'Саморазвитие': 2.0, 'Обучение': 2.0,
    'Здоровье': 1.5, 'Полезное': 1.5, 'Питание': 0.5,
    'Отдых': 0.3, 'Сон': 0.7, 'Социальное': 0.8
  };

  const estimatedScore = () => {
    if (!startTime) return 0;
    const duration = calculateDuration(startTime, endTime || startTime);
    const baseScore = categoryWeights[category] || 0.5;
    return (baseScore * duration).toFixed(2);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {/* Сначала категория */}
      <div style={styles.formGroup}>
        <label style={styles.label}>
          <AnimatedIcon name="tag" size={16} color="#2d3436" /> Категория
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={isLocked}
          style={styles.select}
        >
          <option value="Работа">💼 Работа (+2.0)</option>
          <option value="Саморазвитие">📚 Саморазвитие (+2.0)</option>
          <option value="Обучение">🎓 Обучение (+2.0)</option>
          <option value="Здоровье">🏋️ Здоровье (+1.5)</option>
          <option value="Полезное">🔧 Полезное (+1.5)</option>
          <option value="Питание">🍎 Питание (+0.5)</option>
          <option value="Отдых">🎮 Отдых (+0.3)</option>
          <option value="Сон">😴 Сон (+0.7)</option>
          <option value="Социальное">👥 Социальное (+0.8)</option>
        </select>
      </div>

      {/* Потом время */}
      <div style={styles.formGroup}>
        <label style={styles.label}>
          <AnimatedIcon name="clock" size={16} color="#2d3436" /> Время
        </label>
        <div style={styles.timeRow}>
          <div style={styles.timeGroup}>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              disabled={isLocked}
              required
              style={styles.timeInput}
            />
            <button 
              type="button" 
              onClick={setCurrentTime}
              disabled={isLocked}
              style={styles.nowBtn}
              title="Текущее время"
            >
              <AnimatedIcon name="clock" size={14} color="white" />
            </button>
          </div>
          
          <span style={styles.timeSeparator}>→</span>
          
          <div style={styles.timeGroup}>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              disabled={isLocked}
              style={styles.timeInput}
              placeholder="Конец (опционально)"
            />
            <button 
              type="button" 
              onClick={setEndTimeNow}
              disabled={isLocked}
              style={styles.nowBtn}
              title="Завершить сейчас"
            >
              <AnimatedIcon name="check" size={14} color="white" />
            </button>
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLocked}
        style={styles.submitBtn}
      >
        <AnimatedIcon name="plus" size={18} color="white" />
        Добавить {startTime && `(~${estimatedScore()} баллов)`}
      </button>
    </form>
  );
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '0.9em',
    fontWeight: '600',
    color: '#2d3436',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  timeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  timeGroup: {
    display: 'flex',
    gap: '8px',
    flex: 1,
  },
  timeInput: {
    flex: 1,
    padding: '12px',
    border: '2px solid #dfe6e9',
    borderRadius: '10px',
    fontSize: '14px',
    background: 'white',
    transition: 'all 0.3s ease',
  },
  timeSeparator: {
    fontSize: '1.2em',
    color: '#636e72',
    fontWeight: 'bold',
  },
  nowBtn: {
    background: '#00b894',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '10px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    minWidth: '44px',
  },
  select: {
    width: '100%',
    padding: '12px',
    border: '2px solid #dfe6e9',
    borderRadius: '10px',
    fontSize: '14px',
    background: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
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
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
};

export default ActivityForm;