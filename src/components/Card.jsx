/**
 * Card Component
 * 
 * Premium reusable card with glassmorphism and modern effects.
 * Uses Tailwind utilities with CSS variable references.
 * 
 * Props:
 *   - title: Card title
 *   - description: Card description
 *   - children: Card content
 *   - className: Additional CSS classes
 */

import React from 'react';

export default function Card({ title, description, children, className = '' }) {
    return (
        <div
            className={`
        group
        bg-linear-to-br from-(--color-surface) to-(--color-bg)
        border-2 border-(--color-border)
        rounded-2xl
        shadow-(--shadow-lg)
        p-8
        transition-all duration-300
        hover:shadow-(--shadow-xl)
        hover:border-(--color-border-hover)
        hover:-translate-y-1
        relative
        overflow-hidden
        ${className}
      `}
        >
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-br from-(--color-primary) to-transparent opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

            <div className="relative z-10">
                {title && (
                    <h3 className="text-2xl font-bold text-(--color-text) mb-3 flex items-center gap-2">
                        {title}
                    </h3>
                )}

                {description && (
                    <p className="text-sm text-(--color-text-muted) mb-4 leading-relaxed">
                        {description}
                    </p>
                )}

                {children && (
                    <div className="text-(--color-text-secondary)">
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
}
