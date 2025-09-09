
import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';

type Theme = 'light' | 'dark';

/**
 * @typedef {object} ThemeContextType
 * @property {Theme} theme - The current theme ('light' or 'dark').
 * @property {() => void} toggleTheme - Function to switch between light and dark themes.
 */
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

/**
 * @type {React.Context<ThemeContextType | null>}
 * @description Context for managing the application's color theme.
 */
export const ThemeContext = createContext<ThemeContextType | null>(null);

/**
 * @component ThemeProvider
 * @description Provides the theme state and a function to toggle it. It detects the user's
 * system preference and persists the selected theme in localStorage.
 * @param {object} props
 * @param {React.ReactNode} props.children - The child components that need access to the theme context.
 * @returns {React.ReactElement} The provider component.
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * @hook useTheme
 * @description A custom hook to easily access the theme context.
 * @returns {ThemeContextType} The theme context value.
 * @throws {Error} If used outside of a ThemeProvider.
 */
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
