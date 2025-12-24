/**
 * useTheme Hook
 * 
 * Custom hook for managing theme state with localStorage persistence.
 * 
 * Features:
 * - Loads theme from localStorage on mount
 * - Applies theme via data-theme attribute on document.documentElement
 * - Persists theme changes to localStorage
 * - Provides theme and setTheme to components
 * 
 * Usage:
 *   const { theme, setTheme } = useTheme();
 *   setTheme('blue'); // Switch to blue theme
 */

import { useState, useEffect } from 'react';

// Available themes
export const THEMES = ['gold', 'blue', 'dark', 'emerald', 'rose', 'platinum', 'onyx', 'amethyst', 'sapphire', 'carbon'];

// Default theme
const DEFAULT_THEME = 'gold';

// localStorage key
const THEME_STORAGE_KEY = 'app-theme';

export function useTheme() {
    // Initialize state from localStorage or use default
    const [theme, setThemeState] = useState(() => {
        if (typeof window !== 'undefined') {
            const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
            return savedTheme && THEMES.includes(savedTheme) ? savedTheme : DEFAULT_THEME;
        }
        return DEFAULT_THEME;
    });

    // Apply theme to document element whenever it changes
    useEffect(() => {
        const root = document.documentElement;

        // Remove all theme data attributes
        THEMES.forEach(t => {
            if (root.dataset.theme === t && t !== theme) {
                delete root.dataset.theme;
            }
        });

        // Set new theme
        root.dataset.theme = theme;

        // Persist to localStorage
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }, [theme]);

    // Wrapper function to update theme
    const setTheme = (newTheme) => {
        if (THEMES.includes(newTheme)) {
            setThemeState(newTheme);
        } else {
            console.warn(`Invalid theme: ${newTheme}. Available themes:`, THEMES);
        }
    };

    return { theme, setTheme, availableThemes: THEMES };
}
