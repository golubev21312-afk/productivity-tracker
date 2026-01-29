import { useState } from 'react';

function BadHabitForm({ onAddBadHabit, isLocked }) {
  const [habit, setHabit] = useState('Курение');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const badHabit = {
      id: Date.now(),
      habit,
      details,
      type: 'bad'
    };

    onAddBadHabit(badHabit);
    setDetails('');
    alert('✅ Вредная привычка добавлена');
  };

  return (
    <div style={styles.container}>
      <div style={styles.hint}>
        ⚠️ Отслеживайте вредные привычки для улучшения результатов
      </div>

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>❌ Вредная привычка:</label>
          <select
            value={habit}
            onChange={(e) => setHabit(e.target.value)}
            disabled={isLocked}
            style={styles.select}
          >
            <option value="Курение">🚬 Курение (-3.0)</option>
            <option value="Алкоголь">🍷 Алкоголь (-2.5)</option>
            <option value="Сладкое">🍰 Сладкое (-1.0)</option>
            <option value="Фастфуд">🍔 Фастфуд (-2.0)</option>
            <option value="Прокрастинация">⏰ Прокрастинация (-1.5)</option>
            <option value="Соцсети">📱 Соцсети (-1.0)</option>
            <option value="Поздний сон">🌙 Поздний сон (-1.5)</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>📝 Подробности (опционально):</label>
          <input
            type="text"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Дополнительная информация"
            disabled={isLocked}
            style={styles.input}
          />
        </div>

        <button 
          type="submit" 
          disabled={isLocked}
          style={styles.submitBtn}
        >
          💾 Добавить вредную привычку
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    marginTop: '15px',
  },
  hint: {
    background: '#ffebee',
    color: '#c62828',
    padding: '12px',
    borderRadius: '10px',
    marginBottom: '15px',
    fontSize: '0.85em',
    borderLeft: '3px solid #ef5350',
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
  select: {
    width: '100%',
    padding: '12px',
    border: '2px solid #dfe6e9',
    borderRadius: '10px',
    fontSize: '14px',
    background: 'white',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #dfe6e9',
    borderRadius: '10px',
    fontSize: '14px',
    background: 'white',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #e17055 0%, #d63031 100%)',
    color: 'white',
    padding: '14px 20px',
    border: 'none',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
  },
};

export default BadHabitForm;