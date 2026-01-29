// Кастомные SVG иконки с анимацией

export const Icon = ({ name, size = 24, color = "currentColor", className = "" }) => {
  const icons = {
    // Основные иконки
    chart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M3 3v18h18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 17V9M13 17v-5M8 17v-3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    
    calendar: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="2"/>
        <path d="M16 2v4M8 2v4M3 10h18" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <circle cx="8" cy="14" r="1.5" fill={color}/>
        <circle cx="12" cy="14" r="1.5" fill={color}/>
        <circle cx="16" cy="14" r="1.5" fill={color}/>
      </svg>
    ),
    
    clock: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2"/>
        <path d="M12 7v5l3 3" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    user: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="2"/>
        <path d="M5 20c0-4 3-7 7-7s7 3 7 7" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    target: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2"/>
        <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="2"/>
        <circle cx="12" cy="12" r="2" fill={color}/>
      </svg>
    ),
    
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    
    cross: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    plus: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    download: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    
    trash: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 11v6M14 11v6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    list: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    sparkles: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" fill={color}/>
        <path d="M19 16l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" fill={color}/>
        <path d="M5 5l.5 1.5L7 7l-1.5.5L5 9l-.5-1.5L3 7l1.5-.5L5 5z" fill={color}/>
      </svg>
    ),
    
    fire: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2c-1.5 4-4 6-4 10a4 4 0 008 0c0-4-2.5-6-4-10z" stroke={color} strokeWidth="2" fill={`${color}20`}/>
        <path d="M12 12c0 2-1 3-1 4a1 1 0 002 0c0-1-1-2-1-4z" fill={color}/>
      </svg>
    ),
    
    star: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={color} stroke={color} strokeWidth="1"/>
      </svg>
    ),
    
    lightbulb: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M15 18H9" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 2c-3.3 0-6 2.7-6 6 0 2.5 1.5 4.6 3.5 5.5V17h5v-3.5c2-0.9 3.5-3 3.5-5.5 0-3.3-2.7-6-6-6z" stroke={color} strokeWidth="2" fill={`${color}20`}/>
        <path d="M9 21h6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    briefcase: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="2" y="7" width="20" height="14" rx="2" stroke={color} strokeWidth="2"/>
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke={color} strokeWidth="2"/>
        <path d="M2 12h20" stroke={color} strokeWidth="2"/>
      </svg>
    ),
    
    heart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill={color} stroke={color} strokeWidth="1"/>
      </svg>
    ),
    
    book: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke={color} strokeWidth="2"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke={color} strokeWidth="2"/>
        <path d="M8 6h8M8 10h5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    coffee: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M18 8h1a4 4 0 010 8h-1" stroke={color} strokeWidth="2"/>
        <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke={color} strokeWidth="2"/>
        <path d="M6 1v3M10 1v3M14 1v3" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    dumbbell: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M14.4 14.4L9.6 9.6" stroke={color} strokeWidth="2"/>
        <path d="M18.657 21.485l2.829-2.828-1.414-1.414-2.829 2.828 1.414 1.414zM5.757 8.586L2.93 5.758 1.514 7.172l2.829 2.828 1.414-1.414zM7.172 17.657l-2.829 2.828 1.414 1.414 2.829-2.828-1.414-1.414zM21.486 5.757l-2.829-2.828-1.414 1.414 2.828 2.828 1.415-1.414z" fill={color}/>
      </svg>
    ),
    
    moon: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill={color} stroke={color} strokeWidth="2"/>
      </svg>
    ),
    
    weight: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="10" r="3" stroke={color} strokeWidth="2"/>
        <path d="M12 13v8" stroke={color} strokeWidth="2"/>
        <path d="M8 21h8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
        <path d="M5 21h14" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
    
    sort: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M3 6h18M3 12h12M3 18h6" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    
    tag: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke={color} strokeWidth="2"/>
        <circle cx="7" cy="7" r="1.5" fill={color}/>
      </svg>
    ),
  };

  return icons[name] || null;
};

// Анимированная обертка для иконок
export const AnimatedIcon = ({ name, size = 24, color = "currentColor", animation = "shimmer" }) => {
  const animations = {
    shimmer: 'icon-shimmer 3s infinite',
    pulse: 'icon-pulse 2s infinite',
    spin: 'icon-spin 2s linear infinite',
    bounce: 'icon-bounce 1s infinite',
  };

  return (
    <span style={{ 
      display: 'inline-flex', 
      animation: animations[animation],
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Icon name={name} size={size} color={color} />
    </span>
  );
};

// CSS анимации (добавь в style tag)
export const iconStyles = `
  @keyframes icon-shimmer {
    0%, 100% { 
      filter: brightness(1) drop-shadow(0 0 0px currentColor); 
    }
    50% { 
      filter: brightness(1.4) drop-shadow(0 0 8px currentColor); 
    }
  }

  @keyframes icon-pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.15); }
  }

  @keyframes icon-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes icon-bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
`;

export default Icon;