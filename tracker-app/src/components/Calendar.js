import { useState } from 'react';

function Calendar({ isOpen, onClose, currentDate, onSelectDate, activities }) {
  const [viewDate, setViewDate] = useState(() => {
    const [day, month, year] = currentDate.split('.');
    return new Date(year, month - 1, day);
  });

  if (!isOpen) return null;

  // Получаем информацию о месяце
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();

  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  // Веса категорий для подсчета баллов
  const categoryWeights = {
    'Работа': 2.0, 'Саморазвитие': 2.0, 'Обучение': 2.0,
    'Здоровье': 1.5, 'Полезное': 1.5, 'Питание': 0.5,
    'Отдых': 0.3, 'Сон': 0.7, 'Социальное': 0.8
  };

  // Подсчет баллов для даты
  const getScoreForDate = (dateStr) => {
    const dayActivities = activities.filter(a => a.date === dateStr);
    return dayActivities.reduce((sum, activity) => {
      return sum + (categoryWeights[activity.category] || 0.5);
    }, 0);
  };

  // Цвет дня по баллам
  const getDayColor = (score) => {
    if (score === 0) return '#f8f9fa';
    if (score < 0) return '#ff7675';
    if (score >= 25) return '#81ecec';
    if (score >= 20) return '#55efc4';
    if (score >= 15) return '#74b9ff';
    if (score >= 10) return '#fd79a8';
    if (score >= 5) return '#fab1a0';
    if (score >= 1) return '#ffeaa7';
    return '#f8f9fa';
  };

  // Проверка можно ли редактировать
  const isDayEditable = (dateStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const [day, month, year] = dateStr.split('.');
    const checkDate = new Date(year, month - 1, day);
    checkDate.setHours(0, 0, 0, 0);
    
    return checkDate >= yesterday;
  };

  // Навигация по месяцам
  const changeMonth = (direction) => {
    const newDate = new Date(viewDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setViewDate(newDate);
  };

  // Рендер дней
  const renderDays = () => {
    const days = [];
    const today = new Date().toLocaleDateString('ru-RU');

    // Пустые ячейки до начала месяца
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} style={styles.emptyDay}></div>);
    }

    // Дни месяца
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${day.toString().padStart(2, '0')}.${(month + 1).toString().padStart(2, '0')}.${year}`;
      const score = getScoreForDate(dateStr);
      const isToday = dateStr === today;
      const isCurrent = dateStr === currentDate;
      const isEditable = isDayEditable(dateStr);

      days.push(
        <div
          key={day}
          onClick={() => {
            onSelectDate(dateStr);
            onClose();
          }}
          style={{
            ...styles.day,
            background: getDayColor(score),
            border: isCurrent ? '3px solid #405DE6' : isToday ? '3px solid #00b894' : '2px solid transparent',
            opacity: isEditable ? 1 : 0.6,
            cursor: 'pointer',
          }}
          title={isEditable ? `${dateStr} - ${score.toFixed(1)} баллов` : 'День заблокирован'}
        >
          {!isEditable && <span style={styles.lockIcon}>🔒</span>}
          <div style={styles.dayNumber}>{day}</div>
          {score > 0 && (
            <div style={styles.dayScore}>
              {score > 0 ? '+' : ''}{score.toFixed(1)}
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Шапка */}
        <div style={styles.header}>
          <button onClick={() => changeMonth(-1)} style={styles.navBtn}>◀</button>
          <h2 style={styles.title}>{monthNames[month]} {year}</h2>
          <button onClick={() => changeMonth(1)} style={styles.navBtn}>▶</button>
        </div>

        {/* Дни недели */}
        <div style={styles.weekdays}>
          {['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map(day => (
            <div key={day} style={styles.weekday}>{day}</div>
          ))}
        </div>

        {/* Сетка дней */}
        <div style={styles.daysGrid}>
          {renderDays()}
        </div>

        {/* Легенда */}
        <div style={styles.legend}>
          <h3 style={styles.legendTitle}>📊 Легенда баллов:</h3>
          <div style={styles.legendGrid}>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#f8f9fa'}}></div>
              <span>0</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#ffeaa7'}}></div>
              <span>1-5</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#fab1a0'}}></div>
              <span>5-10</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#fd79a8'}}></div>
              <span>10-15</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#74b9ff'}}></div>
              <span>15-20</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#55efc4'}}></div>
              <span>20-25</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, background: '#81ecec'}}></div>
              <span>25+</span>
            </div>
          </div>
          <p style={styles.hint}>💡 Серые дни 🔒 заблокированы | Зеленая рамка - сегодня</p>
        </div>

        {/* Кнопка закрытия */}
        <button onClick={onClose} style={styles.closeBtn}>✕ Закрыть</button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modal: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    maxWidth: '800px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
    animation: 'slideIn 0.3s ease',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    padding: '0 10px',
  },
  title: {
    margin: 0,
    fontSize: '1.8em',
    color: '#2d3436',
  },
  navBtn: {
    background: '#405DE6',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '10px',
    fontSize: '1.2em',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  weekdays: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '8px',
    marginBottom: '10px',
  },
  weekday: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#636e72',
    fontSize: '0.9em',
    padding: '10px 0',
  },
  daysGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '8px',
    marginBottom: '20px',
  },
  emptyDay: {
    minHeight: '70px',
  },
  day: {
    minHeight: '70px',
    padding: '8px',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  lockIcon: {
    position: 'absolute',
    top: '5px',
    left: '5px',
    fontSize: '0.8em',
  },
  dayNumber: {
    fontSize: '1.2em',
    fontWeight: 'bold',
    color: '#2d3436',
  },
  dayScore: {
    fontSize: '0.75em',
    fontWeight: '600',
    marginTop: '4px',
    color: '#2d3436',
  },
  legend: {
    background: '#f8f9fa',
    padding: '15px',
    borderRadius: '12px',
    marginBottom: '15px',
  },
  legendTitle: {
    margin: '0 0 10px 0',
    fontSize: '1em',
    color: '#2d3436',
  },
  legendGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
    gap: '10px',
    marginBottom: '10px',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '0.85em',
  },
  legendColor: {
    width: '20px',
    height: '20px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  hint: {
    fontSize: '0.85em',
    color: '#636e72',
    margin: '10px 0 0 0',
    textAlign: 'center',
  },
  closeBtn: {
    background: '#e17055',
    color: 'white',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '10px',
    fontSize: '1em',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.3s ease',
  },
};

export default Calendar;