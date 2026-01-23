
export const Colors = {
  light: {
    primary: '#FFD700', // Yellow from logo
    secondary: '#10B981', // Modern green (replaces brown)
    background: 'rgba(255, 255, 255, 0.85)',
    card: 'rgba(255, 255, 255, 0.75)',
    text: '#1a1a1a',
    border: 'rgba(16, 185, 129, 0.2)', // Green border
    notification: '#FF6B6B',
    success: '#4CAF50',
    glass: 'rgba(255, 255, 255, 0.65)',
  },
  dark: {
    primary: '#FFD700',
    secondary: '#10B981', // Modern green (replaces brown)
    background: 'rgba(26, 26, 26, 0.85)',
    card: 'rgba(40, 40, 40, 0.75)',
    text: '#ffffff',
    border: 'rgba(255, 215, 0, 0.2)',
    notification: '#FF6B6B',
    success: '#4CAF50',
    glass: 'rgba(40, 40, 40, 0.65)',
  },
};

export const borderColor = (isDark: boolean) => 
  isDark ? Colors.dark.border : Colors.light.border;

export const appleRed = '#FF3B30';
