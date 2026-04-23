/* =========================================
   Theme Context — Dark/Light mode provider
   ========================================= */
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('toolbox-theme');
    return saved ? saved === 'dark' : true; // Default dark
  });

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('toolbox-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const toggle = () => setDark(d => !d);

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
