import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export default function ThemeComponent() {
  const { theme, toggleTheme, currentTheme } = useContext(ThemeContext);

  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '15px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>1. Theme Changer</h5>
      <button 
        onClick={toggleTheme} 
        style={{ 
          backgroundColor: theme.background, 
          color: theme.foreground, 
          border: '1px solid #999', 
          padding: '6px 12px', 
          cursor: 'pointer', 
          fontWeight: 'bold',
          borderRadius: '4px'
        }}
      >
        Toggle Theme ({currentTheme.toUpperCase()})
      </button>
    </div>
  );
}