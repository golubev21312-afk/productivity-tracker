import { useState } from 'react';
import { AnimatedIcon } from './Icons';

function ActivityList({ activities, onDelete, calculateScore, categoryWeights, badHabitWeights }) {
  const [expandedId, setExpandedId] = useState(null);
  const [viewMode, setViewMode] = useState('cards'); // cards | compact | timeline

  if (activities.length === 0) {
    return (
      <div style={styles.empty}>
        <AnimatedIcon name="list" size={48} color="#dfe6e9" animation="pulse" />
        <p style={styles.emptyText}>Активности появятся здесь...</p>
        <p style={styles.emptyHint}>Добавьте первую активность чтобы начать отслеживание</p>
      </div>
    );
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Работа': 'briefcase',
      'Здоровье': 'heart',
      'Обучение': 'book',
      'Саморазвитие': 'lightbulb',
      'Отдых': 'coffee',
      'Сон': 'moon',
    };
    return icons[category] || 'tag';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Работа': '#405DE6',
      'Здоровье': '#00b894',
      'Обучение': '#8e44ad',
      'Саморазвитие': '#f39c12',
      'Отдых': '#3498db',
      'Сон': '#2c3e50',
      'Полезное': '#16a085',
      'Питание': '#27ae60',
      'Социальное': '#e74c3c',
    };
    return colors[category] || '#636e72';
  };

  const formatDuration = (duration) => {
    if (!duration) return '';
    const hours = Math.floor(duration);
    const minutes = Math.round((duration - hours) * 60);
    if (hours === 0) return `${minutes}м`;
    if (minutes === 0) return `${hours}ч`;
    return `${hours}ч ${minutes}м`;
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Timeline View
  if (viewMode === 'timeline') {
    return (
      <div style={styles.container}>
        <div style={styles.viewToggle}>
          <button onClick={() => setViewMode('cards')} style={styles.viewBtn}>
            <AnimatedIcon name="list" size={16} color="#636e72" /> Карточки
          </button>
          <button onClick={() => setViewMode('timeline')} style={{...styles.viewBtn, ...styles.viewBtnActive}}>
            <AnimatedIcon name="clock" size={16} color="white" /> Таймлайн
          </button>
        </div>

        <div style={styles.timeline}>
          {activities.map((activity, index) => {
            const score = activity.type === 'good' 
              ? calculateScore(activity) 
              : (badHabitWeights?.[activity.habit] || -1);
            const color = activity.type === 'good' 
              ? getCategoryColor(activity.category)
              : '#e17055';
            
            const nextActivity = activities[index + 1];
            const nextColor = nextActivity 
              ? (nextActivity.type === 'good' 
                  ? getCategoryColor(nextActivity.category) 
                  : '#e17055')
              : color;

            return (
              <div key={activity.id} style={styles.timelineItem}>
                <div style={{...styles.timelineDot, background: color}}></div>
                {index < activities.length - 1 && (
                  <div style={{...styles.timelineLine, background: `linear-gradient(to bottom, ${color}, ${nextColor})`}}></div>
                )}
                <div style={{...styles.timelineCard, borderColor: color}}>
                  {activity.type === 'good' && (
                    <div style={styles.timelineTime}>{activity.startTime}</div>
                  )}
                  <div style={styles.timelineContent}>
                    <strong>{activity.action || activity.habit}</strong>
                    {activity.duration && (
                      <span style={styles.timelineDuration}>
                        {formatDuration(activity.duration)} • {score.toFixed(1)} баллов
                      </span>
                    )}
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); onDelete(activity.id); }} style={styles.timelineDelete}>
                    <AnimatedIcon name="trash" size={14} color="#e17055" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Cards View (default)
  return (
    <div style={styles.container}>
      <div style={styles.viewToggle}>
        <button onClick={() => setViewMode('cards')} style={{...styles.viewBtn, ...styles.viewBtnActive}}>
          <AnimatedIcon name="list" size={16} color="white" /> Карточки
        </button>
        <button onClick={() => setViewMode('timeline')} style={styles.viewBtn}>
          <AnimatedIcon name="clock" size={16} color="#636e72" /> Таймлайн
        </button>
      </div>

      <div style={styles.list}>
        {activities.map(activity => {
          const isExpanded = expandedId === activity.id;
          const isBad = activity.type === 'bad';
          const score = isBad 
            ? (badHabitWeights[activity.habit] || -1)
            : calculateScore(activity);
          const color = isBad ? '#e17055' : getCategoryColor(activity.category);
          const icon = isBad ? 'cross' : getCategoryIcon(activity.category);

          return (
            <div 
              key={activity.id} 
              style={{
                ...styles.card,
                borderLeftColor: color,
                ...(isBad ? styles.badCard : {}),
                ...(isExpanded ? styles.cardExpanded : {})
              }}
              onClick={() => toggleExpand(activity.id)}
            >
              <div style={styles.cardHeader}>
                <div style={{...styles.iconCircle, background: `${color}15`, borderColor: color}}>
                  <AnimatedIcon name={icon} size={20} color={color} animation="pulse" />
                </div>

                <div style={styles.cardContent}>
                  {activity.type === 'good' && (
                    <div style={styles.timeInfo}>
                      <AnimatedIcon name="clock" size={14} color="#636e72" />
                      <span>{activity.startTime}</span>
                      {activity.endTime !== activity.startTime && (
                        <>
                          <span style={styles.arrow}>→</span>
                          <span>{activity.endTime}</span>
                        </>
                      )}
                      {activity.duration && (
                        <span style={styles.duration}>
                          ({formatDuration(activity.duration)})
                        </span>
                      )}
                    </div>
                  )}

                  <div style={styles.actionText}>
                    {activity.action || activity.habit}
                  </div>

                  {isExpanded && activity.details && (
                    <div style={styles.details}>
                      {activity.details}
                    </div>
                  )}
                </div>

                <div style={styles.cardRight}>
                  <div style={{
                    ...styles.scoreBadge,
                    background: score > 0 ? '#00b89415' : '#e1705515',
                    color: score > 0 ? '#00b894' : '#e17055'
                  }}>
                    {score > 0 ? '+' : ''}{score.toFixed(1)}
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(activity.id);
                    }}
                    style={styles.deleteBtn}
                  >
                    <AnimatedIcon name="trash" size={16} color="white" />
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div style={styles.expandedInfo}>
                  <div style={styles.infoRow}>
                    <AnimatedIcon name="tag" size={14} color="#636e72" />
                    <span>{activity.category || activity.habit}</span>
                  </div>
                  {activity.duration && (
                    <div style={styles.infoRow}>
                      <AnimatedIcon name="clock" size={14} color="#636e72" />
                      <span>
                        Длительность: {formatDuration(activity.duration)} • 
                        Базовая ставка: {categoryWeights[activity.category] || 0.5}/ч
                      </span>
                    </div>
                  )}
                  <div style={styles.infoRow}>
                    <AnimatedIcon name="chart" size={14} color="#636e72" />
                    <span>Влияние на общий балл: {score > 0 ? '+' : ''}{score.toFixed(1)}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: 'relative',
  },
  viewToggle: {
    display: 'flex',
    gap: '8px',
    marginBottom: '15px',
    background: 'white',
    padding: '4px',
    borderRadius: '10px',
    border: '1px solid #dfe6e9',
  },
  viewBtn: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '8px 12px',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.85em',
    fontWeight: '500',
    color: '#636e72',
    transition: 'all 0.3s ease',
  },
  viewBtnActive: {
    background: '#405DE6',
    color: 'white',
  },
  empty: {
    textAlign: 'center',
    padding: '40px 20px',
    color: '#636e72',
  },
  emptyText: {
    fontSize: '1.1em',
    marginTop: '15px',
    fontWeight: '500',
  },
  emptyHint: {
    fontSize: '0.9em',
    opacity: 0.7,
    marginTop: '8px',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxHeight: '500px',
    overflowY: 'auto',
    paddingRight: '8px',
  },
  card: {
    background: 'white',
    padding: '16px',
    borderRadius: '12px',
    borderLeft: '4px solid',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  cardExpanded: {
    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
    transform: 'translateY(-2px)',
  },
  badCard: {
    background: '#fff5f5',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  iconCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid',
    flexShrink: 0,
  },
  cardContent: {
    flex: 1,
    minWidth: 0,
  },
  timeInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85em',
    color: '#636e72',
    marginBottom: '6px',
    flexWrap: 'wrap',
  },
  arrow: {
    fontSize: '1em',
    opacity: 0.5,
  },
  duration: {
    fontWeight: '600',
    color: '#00b894',
  },
  actionText: {
    fontSize: '1em',
    fontWeight: '500',
    color: '#2d3436',
    lineHeight: '1.4',
  },
  details: {
    marginTop: '8px',
    fontSize: '0.9em',
    color: '#636e72',
    fontStyle: 'italic',
  },
  cardRight: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'flex-end',
  },
  scoreBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.9em',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  },
  deleteBtn: {
    background: '#e17055',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  expandedInfo: {
    marginTop: '12px',
    paddingTop: '12px',
    borderTop: '1px solid #f0f0f0',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.85em',
    color: '#636e72',
  },
  // Timeline styles
  timeline: {
    position: 'relative',
    maxHeight: '500px',
    overflowY: 'auto',
  },
  timelineItem: {
    position: 'relative',
    paddingLeft: '40px',
    paddingBottom: '20px',
  },
  timelineDot: {
    position: 'absolute',
    left: '0',
    top: '8px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: '3px solid white',
    boxShadow: '0 0 0 2px currentColor',
  },
  timelineLine: {
    position: 'absolute',
    left: '7px',
    top: '24px',
    width: '2px',
    height: 'calc(100% - 4px)',
  },
  timelineCard: {
    background: 'white',
    padding: '12px',
    borderRadius: '10px',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  timelineTime: {
    fontSize: '0.85em',
    fontWeight: 'bold',
    color: '#636e72',
    minWidth: '50px',
  },
  timelineContent: {
    flex: 1,
    fontSize: '0.9em',
  },
  timelineDuration: {
    display: 'block',
    fontSize: '0.85em',
    color: '#00b894',
    marginTop: '4px',
  },
  timelineDelete: {
    background: 'transparent',
    border: 'none',
    padding: '4px',
    cursor: 'pointer',
  },
};

export default ActivityList;