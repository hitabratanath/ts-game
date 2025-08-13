'use client';
import { createContext, ReactNode, useContext, useState } from 'react';
export type ThemeType = 'vs-dark' | 'light';
interface ThemeContextProps {
  theme: ThemeType;
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeType>('vs-dark');
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'vs-dark' : 'light'));
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};
