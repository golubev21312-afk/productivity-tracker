import { useState } from 'react';
import { AnimatedIcon } from './Icons';

function DailyGoals({ goals = [], onSaveGoals }) {
  const [newGoalText, setNewGoalText] = useState('');

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;

    const newGoal = {
      id: Date.now(),
      text: newGoalText,
      completed: false
    };

    onSaveGoals([...goals, newGoal]);
    setNewGoalText('');
  };

  const toggleGoal = (id) => {
    const updated = goals.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    );
    onSaveGoals(updated);
  };

  const deleteGoal = (id) => {
    onSaveGoals(goals.filter(goal => goal.id !== id));
  };

  const completedCount = goals.filter(g => g.completed).length;
  const totalCount = goals.length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>
          <AnimatedIcon name="target" size={18} color="#1565c0" animation="pulse" /> Цели на сегодня
        </h3>
        {totalCount > 0 && (
          <div style={styles.progress}>
            {completedCount}/{totalCount}
          </div>
        )}
      </div>

      <form onSubmit={handleAddGoal} style={styles.form}>
        <input
          type="text"
          value={newGoalText}
          onChange={(e) => setNewGoalText(e.target.value)}
          placeholder="Добавить новую цель..."
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>
          <AnimatedIcon name="plus" size={16} color="white" />
        </button>
      </form>

      {goals.length === 0 ? (
        <p style={styles.emptyText}>Добавьте цели на сегодня!</p>
      ) : (
        <div style={styles.goalsList}>
          {goals.map(goal => (
            <div key={goal.id} style={styles.goalItem}>
              <div style={styles.goalContent} onClick={() => toggleGoal(goal.id)}>
                <div style={{
                  ...styles.checkbox,
                  ...(goal.completed ? styles.checkboxChecked : {})
                }}>
                  {goal.completed && '✓'}
                </div>
                <span style={{
                  ...styles.goalText,
                  ...(goal.completed ? styles.goalTextCompleted : {})
                }}>
                  {goal.text}
                </span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  deleteGoal(goal.id);
                }}
                style={styles.deleteBtn}
              >
                <AnimatedIcon name="cross" size={12} color="white" />
              </button>
            </div>
          ))}
        </div>
      )}

      {totalCount > 0 && (
        <div style={styles.progressBar}>
          <div style={{
            ...styles.progressFill,
            width: `${(completedCount / totalCount) * 100}%`
          }}></div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
    padding: '18px',
    borderRadius: '12px',
    marginTop: '15px',
    borderLeft: '4px solid #2196f3',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  title: {
    margin: 0,
    fontSize: '1em',
    color: '#1565c0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  progress: {
    background: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.85em',
    fontWeight: 'bold',
    color: '#1976d2',
  },
  form: {
    display: 'flex',
    gap: '8px',
    marginBottom: '12px',
  },
  input: {
    flex: 1,
    padding: '10px',
    border: '2px solid #90caf9',
    borderRadius: '8px',
    fontSize: '0.9em',
    background: 'white',
    boxSizing: 'border-box',
  },
  addBtn: {
    background: '#2196f3',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1em',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64b5f6',
    fontSize: '0.9em',
    margin: '10px 0',
  },
  goalsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  goalItem: {
    background: 'white',
    padding: '12px',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  goalContent: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    border: '2px solid #2196f3',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '0.8em',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    flexShrink: 0,
  },
  checkboxChecked: {
    background: '#2196f3',
    color: 'white',
  },
  goalText: {
    fontSize: '0.9em',
    color: '#2d3436',
  },
  goalTextCompleted: {
    textDecoration: 'line-through',
    opacity: 0.6,
  },
  deleteBtn: {
    background: '#e17055',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85em',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  progressBar: {
    height: '8px',
    background: 'rgba(255,255,255,0.5)',
    borderRadius: '10px',
    marginTop: '12px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #2196f3, #00b894)',
    borderRadius: '10px',
    transition: 'width 0.5s ease',
  },
};

export default DailyGoals;