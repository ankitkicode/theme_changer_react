/**
 * Button Component
 * 
 * Premium button with advanced hover effects and variants.
 * Fully themed using CSS variables.
 * 
 * Props:
 *   - children: Button content
 *   - variant: 'primary' | 'secondary'
 *   - onClick: Click handler
 *   - className: Additional CSS classes
 *   - disabled: Disabled state
 */

import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  onClick,
  className = '',
  disabled = false,
  ...props
}) {
  const baseStyles = `
    relative
    px-8 py-4
    rounded-xl
    font-bold text-base
    transition-all duration-200
    focus:outline-none focus:ring-4 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    transform active:scale-95
    overflow-hidden
    group
  `;

  const variantStyles = {
    primary: `
      bg-linear-to-r from-(--color-primary) to-(--color-accent)
      text-white
      hover:shadow-(--shadow-primary)
      hover:scale-105
      shadow-(--shadow-lg)
      focus:ring-(--color-primary)
      before:absolute before:inset-0
      before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent
      before:translate-x-[-200%] before:transition-transform before:duration-500
      hover:before:translate-x-[200%]
    `,
    secondary: `
      bg-(--color-surface)
      text-(--color-text)
      border-2 border-(--color-border)
      hover:bg-(--color-surface-hover)
      hover:border-(--color-primary)
      hover:text-(--color-primary)
      hover:scale-105
     shadow-(--shadow-md)
      hover:shadow-(--shadow-lg)
      focus:ring-(--color-border)
    `
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
