/**
 * Header Component
 * 
 * Premium application header with glassmorphism effect.
 * Features logo, title, and integrated theme picker.
 */

import React from 'react';
import ThemePicker from './ThemePicker';

export default function Header({ theme, onThemeChange }) {
    return (
        <header className="
      sticky top-1 z-50
            bg-(--color-surface)
      bg-opacity-80
            border-b-2 border-(--color-border)
            shadow-(--shadow-lg)
      backdrop-blur-xl
    ">
            <div className="
        max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-8
        py-5
        flex items-center justify-between
        flex-wrap gap-4
      ">
                {/* Logo */}
                <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="
                    w-12 h-12
                    bg-linear-to-br from-(--color-primary) to-(--color-accent)
            rounded-xl
            flex items-center justify-center
                    shadow-(--shadow-primary)
            transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
          ">
                        <svg
                            className="w-7 h-7 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                            />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-(--color-text) group-hover:text-(--color-primary) transition-colors">
                            Theme Changer
                        </h1>
                        <p className="text-xs font-semibold text-(--color-text-muted) uppercase tracking-wide">
                            Production Ready
                        </p>
                    </div>
                </div>

                {/* Theme Picker */}
                <ThemePicker currentTheme={theme} onThemeChange={onThemeChange} />
            </div>
        </header>
    );
}
