'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    console.log('🔧 ThemeProvider: Initial mount effect');
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as Theme;
    console.log('💾 ThemeProvider: Saved theme from localStorage:', savedTheme);
    if (savedTheme) {
      console.log('🎨 ThemeProvider: Setting theme to saved value:', savedTheme);
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    console.log('⚙️ ThemeProvider: Theme effect triggered. Mounted:', mounted, 'Theme:', theme);
    if (!mounted) return;

    const root = document.documentElement;

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      console.log('🌍 ThemeProvider: System theme detected:', systemTheme);
      setResolvedTheme(systemTheme);
      root.classList.toggle('dark', systemTheme === 'dark');
      console.log('🎯 ThemeProvider: Applied system theme. Dark class:', systemTheme === 'dark');
    } else {
      console.log('🎨 ThemeProvider: Using explicit theme:', theme);
      setResolvedTheme(theme);
      root.classList.toggle('dark', theme === 'dark');
      console.log('🎯 ThemeProvider: Applied explicit theme. Dark class:', theme === 'dark');
    }

    console.log('💾 ThemeProvider: Saving theme to localStorage:', theme);
    localStorage.setItem('theme', theme);
    console.log('📊 ThemeProvider: Current HTML classes:', root.className);
  }, [theme, mounted]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        const systemTheme = mediaQuery.matches ? 'dark' : 'light';
        setResolvedTheme(systemTheme);
        document.documentElement.classList.toggle('dark', systemTheme === 'dark');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    console.log('🔄 ThemeProvider: Toggling theme from', resolvedTheme, 'to', newTheme);
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}