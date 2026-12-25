import { createContext, useContext } from 'react';
import type { Theme } from './palette';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({ theme: 'light', toggleTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);
