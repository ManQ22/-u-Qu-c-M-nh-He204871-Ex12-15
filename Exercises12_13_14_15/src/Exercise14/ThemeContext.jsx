import { useState } from 'react';
import { ThemeContext, themes } from './context'; // Import từ file context.js vừa tạo

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState('light');
  const toggleTheme = () => setCurrentTheme(p => p === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme: themes[currentTheme], toggleTheme, currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}