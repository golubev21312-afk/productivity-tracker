import { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.timeDisplay}>
        <div style={styles.time}>{formatTime(time)}</div>
        <div style={styles.date}>{formatDate(time)}</div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    borderRadius: '15px',
    marginBottom: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    textAlign: 'center',
  },
  timeDisplay: {
    color: 'white',
  },
  time: {
    fontSize: '3em',
    fontWeight: 'bold',
    marginBottom: '5px',
    fontFamily: 'monospace',
    letterSpacing: '0.1em',
    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  date: {
    fontSize: '1.2em',
    opacity: 0.9,
    textTransform: 'capitalize',
  },
};

export default Clock;