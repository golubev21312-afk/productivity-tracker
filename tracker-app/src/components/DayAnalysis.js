import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { activityService, goalService, dayDataService, statsService } from '../api';
import LogoutButton from './LogoutButton';
import ActivityForm from './ActivityForm';
import ActivityList from './ActivityList';
import BadHabitForm from './BadHabitForm';
import DailyGoals from './DailyGoals';
import UserProfile from './UserProfile';
import Calendar from './Calendar';

function DayAnalysis() {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState('');
  const [activities, setActivities] = useState([]);
  const [goals, setGoals] = useState([]);
  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);
  const [daySummary, setDaySummary] = useState(null);
  const [activeTab, setActiveTab] = useState('good');

  useEffect(() => {
    const today = new Date();
    const dateStr = formatDate(today);
    setCurrentDate(dateStr);
    loadDayData(dateStr);
  }, []);

  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };
  const loadDayData = async (date) => {
    try {
      setLoading(true);
      const [activitiesData, goalsData, summaryData, dayData] = await Promise.all([
        activityService.getByDate(date),
        goalService.getByDate(date),
        statsService.getDaySummary(date),
        dayDataService.get(date)
      ]);
      setActivities(activitiesData.activities || []);
      setGoals(goalsData.goals || []);
      setDaySummary(summaryData);
      setUserData(dayData.dayData || {});
    } catch (error) {
      console.error('Ошибка:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddActivity = async (activityData) => {
    try {
      await activityService.create({ ...activityData, date: currentDate });
      loadDayData(currentDate);
      alert('✅ Добавлено');
    } catch (error) {
      alert('❌ Ошибка: ' + error.message);
    }
  };

  const handleAddBadHabit = async (habitData) => {
    try {
      await activityService.create({
        date: currentDate,
        type: 'bad',
        category: habitData.habit,
        action: habitData.details || habitData.habit,
        habit: habitData.habit
      });
      loadDayData(currentDate);
      alert('✅ Добавлено');
    } catch (error) {
      alert('❌ Ошибка');
    }
  };

  const handleDeleteActivity = async (id) => {
    if (!window.confirm('Удалить?')) return;
    try {
      await activityService.delete(id);
      loadDayData(currentDate);
    } catch (error) {
      alert('❌ Ошибка');
    }
  };

  const handleSaveGoals = async (newGoals) => {
    try {
      const oldGoals = goals.filter(g => !newGoals.find(ng => ng.id === g.id));
      for (const goal of oldGoals) {
        await goalService.delete(goal.id);
      }
      for (const goal of newGoals) {
        if (goal.id > 1000000000000) {
          await goalService.create({
            date: currentDate,
            text: goal.text,
            completed: goal.completed
          });
        } else {
          await goalService.update(goal.id, { completed: goal.completed });
        }
      }
      loadDayData(currentDate);
    } catch (error) {
      alert('❌ Ошибка');
    }
  };

  const handleSaveUserData = async (data) => {
    try {
      await dayDataService.set({
        date: currentDate,
        mood: data.mood,
        moodText: data.moodText,
        weight: data.weight ? parseFloat(data.weight) : null
      });
      loadDayData(currentDate);
      alert('✅ Сохранено');
    } catch (error) {
      alert('❌ Ошибка');
    }
  };
  // ЭКСПОРТ В JSON
  const handleExportJSON = () => {
    try {
      const exportData = {
        date: currentDate,
        user: user?.name || user?.email,
        totalScore: totalScore,
        activities: activities,
        goals: goals,
        userData: userData
      };

      const json = JSON.stringify(exportData, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `tracker-${currentDate.replace(/\./g, '-')}.json`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 100);
      alert('✅ JSON сохранён!');
    } catch (e) {
      alert('❌ Ошибка: ' + e.message);
    }
  };

  // ЭКСПОРТ В TXT
  const handleExportTXT = () => {
    try {
      const text = `
📊 ОТЧЁТ ТРЕКЕРА
================

📅 Дата: ${currentDate}
👤 ${user?.name || user?.email}

📈 СТАТИСТИКА:
- Балл: ${totalScore.toFixed(1)}
- Активностей: ${goodActivities.length}
- Вредных: ${badActivities.length}
- Целей: ${goals.filter(g => g.completed).length}/${goals.length}

✅ АКТИВНОСТИ:
${goodActivities.map(a => `${a.startTime}-${a.endTime} | ${a.category}: ${a.action}`).join('\n')}

❌ ВРЕДНЫЕ:
${badActivities.map(a => `${a.category}: ${a.action || '-'}`).join('\n')}

🎯 ЦЕЛИ:
${goals.map(g => `[${g.completed ? '✓' : ' '}] ${g.text}`).join('\n')}

😊 ${userData.mood || ''} ${userData.moodText || ''}
⚖️ ${userData.weight || '-'} кг

---
${new Date().toLocaleString('ru-RU')}
`;

      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `tracker-${currentDate.replace(/\./g, '-')}.txt`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 100);
      alert('✅ TXT сохранён!');
    } catch (e) {
      alert('❌ Ошибка: ' + e.message);
    }
  };
  const categoryWeights = {
    'Работа': 2.0, 'Саморазвитие': 2.0, 'Обучение': 2.0,
    'Здоровье': 1.5, 'Полезное': 1.5, 'Питание': 0.5,
    'Отдых': 0.3, 'Сон': 0.7, 'Социальное': 0.8
  };

  const badHabitWeights = {
    'Курение': -3.0, 'Алкоголь': -2.5, 'Сладкое': -1.0,
    'Фастфуд': -2.0, 'Прокрастинация': -1.5, 
    'Соцсети': -1.0, 'Поздний сон': -1.5
  };

  const calculateScore = (activity) => {
    const weight = categoryWeights[activity.category] || 0.5;
    return weight * (activity.duration || 0);
  };

  const isLocked = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const [day, month, year] = currentDate.split('.');
    const checkDate = new Date(year, month - 1, day);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < yesterday;
  };

  const totalScore = daySummary?.summary?.totalScore || 0;
  const goodActivities = activities.filter(a => a.type === 'good');
  const badActivities = activities.filter(a => a.type === 'bad');

  const getBestHour = () => {
    const hourStats = {};
    goodActivities.forEach(activity => {
      const hour = activity.startTime?.split(':')[0] || '00';
      const weight = categoryWeights[activity.category] || 0.5;
      hourStats[hour] = (hourStats[hour] || 0) + weight;
    });
    let bestHour = '-';
    let bestScore = 0;
    for (const [hour, score] of Object.entries(hourStats)) {
      if (score > bestScore) {
        bestScore = score;
        bestHour = hour + ':00';
      }
    }
    return bestHour === '-' ? '07:00' : bestHour;
  };

  const getRecommendations = () => {
    const recs = [];
    const categoryStats = {};
    goodActivities.forEach(a => {
      categoryStats[a.category] = (categoryStats[a.category] || 0) + 1;
    });

    if (!categoryStats['Здоровье'] || categoryStats['Здоровье'] < 2) {
      recs.push('💪 Добавьте больше физической активности');
    }
    if (!categoryStats['Работа'] || categoryStats['Работа'] < 3) {
      recs.push('💼 Уделите больше времени работе/учебе');
    }
    if (badActivities.length > 3) {
      recs.push('⚠️ Слишком много вредных привычек');
    }
    if (totalScore > 25) {
      recs.push('🎉 Отличный день!');
    }
    if (totalScore < 5 && goodActivities.length > 0) {
      recs.push('📈 Фокусируйтесь на продуктивных задачах');
    }
    if (recs.length === 0 && goodActivities.length > 0) {
      recs.push('✅ Хороший баланс!');
    }
    if (goodActivities.length === 0 && badActivities.length === 0) {
      recs.push('📝 Начните добавлять активности');
    }
    return recs;
  };
  if (loading) {
    return <div style={styles.loading}><div style={styles.spinner}></div><p>Загрузка...</p></div>;
  }

  const recommendations = getRecommendations();

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        {/* Шапка */}
        <div style={styles.header}>
          <div style={styles.dateInfo}>
            <div style={styles.dateIcon}>📅</div>
            <div>
              <div style={styles.date}>{currentDate}</div>
              <div style={styles.stats}>
                Балл: <strong>{totalScore.toFixed(1)}</strong> • 
                Активностей: <strong>{goodActivities.length}</strong> • 
                Вредных: <strong>{badActivities.length}</strong>
              </div>
            </div>
          </div>
          <div style={styles.headerButtons}>
            <button onClick={() => setShowCalendar(true)} style={styles.calendarBtn}>
              📆 Календарь
            </button>
            <button onClick={handleExportJSON} style={styles.exportBtn}>
              📄 JSON
            </button>
            <button onClick={handleExportTXT} style={{...styles.exportBtn, background: '#2ecc71'}}>
              📝 TXT
            </button>
          </div>
        </div>

        {/* Сетка */}
        <div style={styles.grid}>
          {/* Левая колонка */}
          <div style={styles.column}>
            <div style={styles.tabs}>
              <button onClick={() => setActiveTab('good')} style={{...styles.tab, ...(activeTab === 'good' ? styles.tabActive : {})}}>✅ Полезные</button>
              <button onClick={() => setActiveTab('bad')} style={{...styles.tab, ...(activeTab === 'bad' ? styles.tabActive : {})}}>❌ Вредные</button>
              <button onClick={() => setActiveTab('profile')} style={{...styles.tab, ...(activeTab === 'profile' ? styles.tabActive : {})}}>👤 Профиль</button>
            </div>

            <div style={styles.card}>
              {activeTab === 'good' && <ActivityForm onAddActivity={handleAddActivity} isLocked={isLocked()} />}
              {activeTab === 'bad' && <BadHabitForm onAddBadHabit={handleAddBadHabit} isLocked={isLocked()} />}
              {activeTab === 'profile' && <UserProfile userData={userData} onSaveUserData={handleSaveUserData} />}
            </div>

            <DailyGoals goals={goals} onSaveGoals={handleSaveGoals} />
          </div>
          {/* Правая колонка */}
          <div style={styles.column}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>📋 Список активностей</h3>
              <ActivityList 
                activities={activities} 
                onDelete={handleDeleteActivity} 
                calculateScore={calculateScore} 
                categoryWeights={categoryWeights} 
                badHabitWeights={badHabitWeights} 
              />
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>📊 Анализ дня</h3>
              <div style={styles.analysisGrid}>
                <div style={styles.stat}>
                  <div style={styles.statValue}>{totalScore.toFixed(1)}</div>
                  <div style={styles.statLabel}>Балл</div>
                </div>
                <div style={styles.stat}>
                  <div style={styles.statValue}>{goodActivities.length}</div>
                  <div style={styles.statLabel}>Полезных</div>
                </div>
                <div style={styles.stat}>
                  <div style={styles.statValue}>{badActivities.length}</div>
                  <div style={styles.statLabel}>Вредных</div>
                </div>
                <div style={styles.stat}>
                  <div style={styles.statValue}>{getBestHour()}</div>
                  <div style={styles.statLabel}>Час</div>
                </div>
              </div>
              
              <div style={styles.rating}>
                {totalScore >= 20 ? '⭐⭐⭐⭐⭐ Отлично!' : 
                 totalScore >= 15 ? '⭐⭐⭐⭐ Хорошо' : 
                 totalScore >= 10 ? '⭐⭐⭐ Нормально' : 
                 totalScore >= 5 ? '⭐⭐ Можно лучше' : '⭐ Старайся'}
              </div>
            </div>

            {/* РЕКОМЕНДАЦИИ */}
            <div style={styles.recommendations}>
              <h3 style={styles.recommendationsTitle}>💡 Рекомендации</h3>
              <ul style={styles.recommendationsList}>
                {recommendations.map((rec, i) => (
                  <li key={i} style={styles.recommendationItem}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Календарь */}
        <Calendar 
          isOpen={showCalendar} 
          onClose={() => setShowCalendar(false)} 
          currentDate={currentDate} 
          onSelectDate={(date) => { setCurrentDate(date); loadDayData(date); }} 
          activities={activities} 
        />
        
        {/* Выход */}
        <div style={styles.logout}>
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
const styles = {
  app: { 
    minHeight: '100vh', 
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
    padding: '20px' 
  },
  container: { 
    maxWidth: '1400px', 
    margin: '0 auto' 
  },
  loading: { 
    minHeight: '100vh', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    color: 'white' 
  },
  spinner: { 
    width: '50px', 
    height: '50px', 
    border: '4px solid rgba(255,255,255,0.3)', 
    borderTop: '4px solid white', 
    borderRadius: '50%', 
    animation: 'spin 1s linear infinite' 
  },
  header: { 
    background: 'white', 
    borderRadius: '20px', 
    padding: '20px', 
    marginBottom: '20px', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    flexWrap: 'wrap', 
    gap: '15px', 
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)' 
  },
  dateInfo: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '15px' 
  },
  dateIcon: { 
    fontSize: '2.5em' 
  },
  date: { 
    fontSize: '1.8em', 
    fontWeight: 'bold', 
    color: '#2d3436' 
  },
  stats: { 
    fontSize: '0.9em', 
    color: '#636e72', 
    marginTop: '5px' 
  },
  headerButtons: { 
    display: 'flex', 
    gap: '10px', 
    flexWrap: 'wrap' 
  },
  calendarBtn: { 
    background: '#5e72e4', 
    color: 'white', 
    border: 'none', 
    padding: '12px 24px', 
    borderRadius: '12px', 
    cursor: 'pointer', 
    fontSize: '1em', 
    fontWeight: '600' 
  },
  exportBtn: { 
    background: '#11cdef', 
    color: 'white', 
    border: 'none', 
    padding: '12px 24px', 
    borderRadius: '12px', 
    cursor: 'pointer', 
    fontSize: '1em', 
    fontWeight: '600' 
  },
  grid: { 
    display: 'grid', 
    gridTemplateColumns: '1fr 1fr', 
    gap: '20px' 
  },
  column: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '20px' 
  },
  tabs: { 
    background: 'white', 
    borderRadius: '15px', 
    padding: '8px', 
    display: 'flex', 
    gap: '8px', 
    boxShadow: '0 2px 15px rgba(0,0,0,0.1)' 
  },
  tab: { 
    flex: 1, 
    padding: '12px', 
    border: 'none', 
    background: 'transparent', 
    borderRadius: '10px', 
    cursor: 'pointer', 
    fontSize: '0.95em', 
    fontWeight: '600', 
    color: '#636e72' 
  },
  tabActive: { 
    background: '#5e72e4', 
    color: 'white' 
  },
  card: { 
    background: 'white', 
    borderRadius: '15px', 
    padding: '20px', 
    boxShadow: '0 2px 15px rgba(0,0,0,0.1)' 
  },
  cardTitle: { 
    margin: '0 0 15px 0', 
    fontSize: '1.2em', 
    color: '#2d3436', 
    borderBottom: '2px solid #f0f0f0', 
    paddingBottom: '10px' 
  },
  analysisGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(4, 1fr)', 
    gap: '15px', 
    marginBottom: '20px' 
  },
  stat: { 
    textAlign: 'center', 
    padding: '15px', 
    background: '#f8f9fa', 
    borderRadius: '12px' 
  },
  statValue: { 
    fontSize: '2em', 
    fontWeight: 'bold', 
    color: '#5e72e4' 
  },
  statLabel: { 
    fontSize: '0.85em', 
    color: '#636e72', 
    marginTop: '5px' 
  },
  rating: { 
    textAlign: 'center', 
    fontSize: '1.4em', 
    fontWeight: 'bold', 
    color: '#fdcb6e', 
    padding: '15px', 
    background: 'linear-gradient(135deg, #fff9c4 0%, #ffecb3 100%)', 
    borderRadius: '12px' 
  },
  recommendations: { 
    background: 'linear-gradient(135deg, #fff9c4 0%, #ffecb3 100%)', 
    padding: '20px', 
    borderRadius: '15px', 
    borderLeft: '4px solid #ffc107', 
    boxShadow: '0 2px 15px rgba(0,0,0,0.1)' 
  },
  recommendationsTitle: { 
    margin: '0 0 12px 0', 
    color: '#856404', 
    fontSize: '1.2em', 
    fontWeight: '600' 
  },
  recommendationsList: { 
    margin: 0, 
    paddingLeft: '20px', 
    color: '#856404' 
  },
  recommendationItem: { 
    padding: '6px 0', 
    fontSize: '0.95em' 
  },
  logout: { 
    marginTop: '20px', 
    display: 'flex', 
    justifyContent: 'center' 
  },
};

export default DayAnalysis;