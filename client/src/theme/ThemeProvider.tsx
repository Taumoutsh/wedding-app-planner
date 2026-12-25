import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { palette, type Theme } from './palette';
import { ThemeContext } from './ThemeContext';

const STORAGE_KEY = 'theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

const storedTheme = (): Theme | null => {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === 'light' || value === 'dark' ? value : null;
};

const systemTheme = (): Theme => (systemDark.matches ? 'dark' : 'light');

// Follows the device's day/night setting until the user picks a theme with the
// toggle; the choice is then remembered on this device. The inline script in
// index.html applies the same rule before the first paint, to avoid a flash.
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => storedTheme() ?? systemTheme());

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', palette[theme].blush);
  }, [theme]);

  useEffect(() => {
    const followSystem = () => {
      if (!storedTheme()) setTheme(systemTheme());
    };
    systemDark.addEventListener('change', followSystem);
    return () => systemDark.removeEventListener('change', followSystem);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    setTheme(next);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
