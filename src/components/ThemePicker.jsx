/**
 * ThemePicker Component
 * 
 * Displays circular color buttons for each available theme.
 * Provides visual feedback for the active theme and smooth hover effects.
 * 
 * Props:
 *   - currentTheme: The currently active theme
 *   - onThemeChange: Callback function when theme is changed
 */

import React from 'react';

// Theme configurations with preview colors
const THEME_CONFIG = {
    gold: {
        name: 'Gold',
        description: 'Luxury',
        previewColor: '#f59e0b',
        ringColor: '#fbbf24'
    },
    blue: {
        name: 'Blue',
        description: 'SaaS',
        previewColor: '#3b82f6',
        ringColor: '#60a5fa'
    },
    dark: {
        name: 'Dark',
        description: 'Neutral',
        previewColor: '#737373',
        ringColor: '#a3a3a3'
    },
    emerald: {
        name: 'Emerald',
        description: 'Finance',
        previewColor: '#10b981',
        ringColor: '#34d399'
    },
    rose: {
        name: 'Rose',
        description: 'Creative',
        previewColor: '#f43f5e',
        ringColor: '#fb7185'
    },
    platinum: {
        name: 'Platinum',
        description: 'Elite',
        previewColor: '#c0c0c0',
        ringColor: '#e5e4e2'
    },
    onyx: {
        name: 'Onyx',
        description: 'Luxury Tech',
        previewColor: '#14b8a6',
        ringColor: '#22d3ee'
    },
    amethyst: {
        name: 'Amethyst',
        description: 'Royal',
        previewColor: '#8b5cf6',
        ringColor: '#c084fc'
    },
    sapphire: {
        name: 'Sapphire',
        description: 'Royal Blue',
        previewColor: '#1d4ed8',
        ringColor: '#f59e0b'
    },
    carbon: {
        name: 'Carbon',
        description: 'Advanced',
        previewColor: '#4b5563',
        ringColor: '#00d4ff'
    }
};

export default function ThemePicker({ currentTheme, onThemeChange }) {
    return (
        <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-medium text-(--color-text-secondary) mr-1">
                Theme:
            </span>

            {Object.entries(THEME_CONFIG).map(([themeKey, config]) => {
                const isActive = currentTheme === themeKey;

                return (
                    <button
                        key={themeKey}
                        onClick={() => onThemeChange(themeKey)}
                        className={`
              relative group
              w-10 h-10 rounded-full
              transition-all duration-200
              ${isActive ? 'scale-110' : 'scale-100 hover:scale-105'}
            `}
                        style={{
                            backgroundColor: config.previewColor,
                            boxShadow: isActive
                                ? `0 0 0 3px var(--color-bg), 0 0 0 5px ${config.ringColor}`
                                : '0 2px 4px rgba(0, 0, 0, 0.1)'
                        }}
                        aria-label={`Switch to ${config.name} theme`}
                        title={`${config.name} - ${config.description}`}
                    >
                        {/* Active indicator */}
                        {isActive && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg
                                    className="w-5 h-5 text-white drop-shadow-lg"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                        )}

                        {/* Tooltip on hover */}
                                                <div className="
                            absolute -bottom-10 left-1/2 -translate-x-1/2
                            opacity-0 group-hover:opacity-100
                            pointer-events-none
                            transition-opacity duration-200
                            bg-(--color-surface) text-(--color-text)
                            px-2 py-1 rounded text-xs whitespace-nowrap
                            shadow-(--shadow-md) border border-(--color-border)
                        ">
                            {config.name}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
