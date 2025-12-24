/**
 * App Component
 * 
 * Educational theme changer demonstrating:
 * - How to build a theme system with CSS variables
 * - How to use Tailwind CSS v4 with @tailwindcss/vite
 * - How to implement runtime theme switching
 * - How to persist theme with localStorage
 */

import React from 'react';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import Card from './components/Card';
import Button from './components/Button';

function App() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="min-h-screen bg-[var(--color-bg)] relative overflow-x-hidden">
            {/* Animated Background Gradient - Purely decorative */}
            <div className="fixed inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 -left-4 w-96 h-96 bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
                <div className="absolute top-0 -right-4 w-96 h-96 bg-[var(--color-accent)] rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
                <div className="absolute -bottom-8 left-20 w-96 h-96 bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
            </div>

            {/* Header with Theme Picker */}
            <Header theme={theme} onThemeChange={setTheme} />

            {/* Main Content */}
            <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                {/* Hero Section */}
                <section className="text-center mb-20">
                    <div className="
            inline-flex items-center gap-2
            bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-surface)]
            text-[var(--color-text)]
            px-6 py-3
            rounded-[var(--radius-full)]
            text-sm font-semibold
            mb-8
            border-2 border-[var(--color-border)]
            shadow-[var(--shadow-lg)]
            backdrop-blur-sm
          ">
                        <span className="text-2xl">🎨</span>
                        Production-Ready Theme System
                    </div>

                    <h1 className="
            text-5xl sm:text-6xl lg:text-7xl
            font-black
            text-[var(--color-text)]
            mb-6
            leading-tight
            tracking-tight
          ">
                        Theme Changer
                    </h1>

                    <h2 className="
            text-4xl sm:text-5xl lg:text-6xl
            font-black
            bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-primary)]
            bg-clip-text text-transparent
            mb-8
            leading-tight
          ">
                        Powered by Tailwind v4
                    </h2>

                    <p className="
            text-xl
            text-[var(--color-text-muted)]
            max-w-3xl
            mx-auto
            mb-12
            leading-relaxed
          ">
                        Learn how to build a complete production-ready theme system using React, Vite, and Tailwind CSS v4.
                        <br />
                        All design tokens controlled from a single CSS file with zero configuration.
                    </p>

                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        <Button variant="primary">
                            <span className="flex items-center gap-2">
                                <span>Try Switching Themes</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </Button>
                        <Button variant="secondary">
                            <span className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                <span>Read Docs</span>
                            </span>
                        </Button>
                    </div>
                </section>

                {/* How It Works - Step by Step Tutorial */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black text-[var(--color-text)] mb-4">
                            🚀 How It Works
                        </h2>
                        <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
                            Follow these simple steps to build your own theme system
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Step 1 */}
                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-[var(--shadow-primary)]">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                                Define CSS Variables
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                Create semantic design tokens in <code className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">theme.css</code> using CSS variables
                            </p>
                        </Card>

                        {/* Step 2 */}
                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-[var(--shadow-primary)]">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                                Create Themes
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                Use <code className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">[data-theme]</code> selectors to override variables for each theme
                            </p>
                        </Card>

                        {/* Step 3 */}
                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-[var(--shadow-primary)]">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                                Use in Tailwind
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                Reference variables using bracket notation: <code className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">bg-[var(...)]</code>
                            </p>
                        </Card>

                        {/* Step 4 */}
                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-[var(--shadow-primary)]">
                                4
                            </div>
                            <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                                Switch Themes
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                Change themes by setting <code className="text-xs bg-[var(--color-bg)] px-2 py-1 rounded">data-theme</code> attribute on root element
                            </p>
                        </Card>
                    </div>
                </section>

                {/* Code Examples */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black text-[var(--color-text)] mb-4">
                            💻 Code Examples
                        </h2>
                        <p className="text-lg text-[var(--color-text-muted)]">
                            Copy these examples to build your own theme system
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Example 1: CSS Variables */}
                        <Card title="1️⃣ Define CSS Variables" description="In your theme.css file">
                            <div className="mt-4 bg-[var(--color-bg)] p-4 rounded-xl border border-[var(--color-border)] font-mono text-xs overflow-x-auto">
                                <pre className="text-[var(--color-text)]">
                                    {`:root {
  --color-primary: #f59e0b;
  --color-bg: #fffbeb;
  --color-text: #78350f;
}

[data-theme="blue"] {
  --color-primary: #3b82f6;
  --color-bg: #eff6ff;
  --color-text: #1e3a8a;
}`}
                                </pre>
                            </div>
                        </Card>

                        {/* Example 2: Tailwind Usage */}
                        <Card title="2️⃣ Use in Tailwind" description="Reference variables in className">
                            <div className="mt-4 bg-[var(--color-bg)] p-4 rounded-xl border border-[var(--color-border)] font-mono text-xs overflow-x-auto">
                                <pre className="text-[var(--color-text)]">
                                    {`<div className="
  bg-[var(--color-primary)]
  text-white
  px-6 py-3
  rounded-lg
  shadow-lg
">
  Themed Button
</div>`}
                                </pre>
                            </div>
                        </Card>

                        {/* Example 3: Theme Switch Hook */}
                        <Card title="3️⃣ Create useTheme Hook" description="Hook for theme management">
                            <div className="mt-4 bg-[var(--color-bg)] p-4 rounded-xl border border-[var(--color-border)] font-mono text-xs overflow-x-auto">
                                <pre className="text-[var(--color-text)]">
                                    {`const { theme, setTheme } = useTheme();

// Switch theme
setTheme('blue');

// Apply to document
document.documentElement
  .dataset.theme = theme;`}
                                </pre>
                            </div>
                        </Card>

                        {/* Example 4: localStorage */}
                        <Card title="4️⃣ Persist with localStorage" description="Save user preference">
                            <div className="mt-4 bg-[var(--color-bg)] p-4 rounded-xl border border-[var(--color-border)] font-mono text-xs overflow-x-auto">
                                <pre className="text-[var(--color-text)]">
                                    {`// Save theme
localStorage.setItem(
  'theme', 
  theme
);

// Load on mount
const saved = localStorage
  .getItem('theme');`}
                                </pre>
                            </div>
                        </Card>
                    </div>
                </section>

                {/* Key Features */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black text-[var(--color-text)] mb-4">
                            ✨ Key Features
                        </h2>
                        <p className="text-lg text-[var(--color-text-muted)]">
                            What makes this theme system special
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card title="🎨 5 Beautiful Themes" description="Switch between premium color palettes instantly">
                            <div className="mt-6 space-y-3">
                                {[
                                    { name: 'Gold - Luxury', from: '#f59e0b', to: '#fbbf24' },
                                    { name: 'Blue - SaaS', from: '#3b82f6', to: '#60a5fa' },
                                    { name: 'Dark - Neutral', from: '#737373', to: '#a3a3a3' },
                                    { name: 'Emerald - Finance', from: '#10b981', to: '#34d399' },
                                    { name: 'Rose - Creative', from: '#f43f5e', to: '#fb7185' },
                                ].map((t, i) => (
                                    <div key={i} className="flex items-center gap-3 group cursor-pointer">
                                        <div
                                            className="w-8 h-8 rounded-full shadow-lg group-hover:scale-110 transition-transform"
                                            style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                                        />
                                        <span className="text-sm font-medium">{t.name}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card title="⚡ Zero Configuration" description="No tailwind.config.js required">
                            <div className="mt-6 space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium">No config file needed</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium">Pure CSS variables</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium">@tailwindcss/vite plugin</span>
                                </div>
                            </div>
                        </Card>

                        <Card title="💾 Auto Save" description="Remembers your theme choice">
                            <div className="mt-6">
                                <div className="bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-bg)] p-4 rounded-xl border border-[var(--color-border)]">
                                    <p className="text-sm leading-relaxed mb-3">
                                        Your theme preference is automatically saved in localStorage and restored on page refresh.
                                    </p>
                                    <div className="text-xs font-mono bg-[var(--color-bg)] px-3 py-2 rounded border border-[var(--color-border)]">
                                        Current: <span className="text-[var(--color-primary)] font-bold">{theme}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card title="📱 Fully Responsive" description="Works on all screen sizes">
                            <div className="mt-6 flex items-center justify-around py-4">
                                <div className="text-center">
                                    <svg className="w-8 h-8 text-[var(--color-primary)] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-xs text-[var(--color-text-muted)]">Mobile</span>
                                </div>
                                <div className="text-center">
                                    <svg className="w-10 h-10 text-[var(--color-primary)] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-xs text-[var(--color-text-muted)]">Tablet</span>
                                </div>
                                <div className="text-center">
                                    <svg className="w-12 h-12 text-[var(--color-primary)] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-xs text-[var(--color-text-muted)]">Desktop</span>
                                </div>
                            </div>
                        </Card>

                        <Card title="⚙️ Easy to Extend" description="Add new themes in minutes">
                            <div className="mt-6 bg-[var(--color-bg)] p-4 rounded-xl border border-[var(--color-border)]">
                                <p className="text-sm leading-relaxed mb-3">
                                    Just add a new <code className="text-xs bg-[var(--color-surface)] px-2 py-1 rounded">[data-theme]</code> block in theme.css
                                </p>
                                <div className="text-xs font-mono text-[var(--color-text-muted)]">
                                    <div>[data-theme="purple"] {'{'}</div>
                                    <div className="pl-4">--color-primary: #9333ea;</div>
                                    <div>{'}'}</div>
                                </div>
                            </div>
                        </Card>

                        <Card title="🎯 Production Ready" description="Clean, maintainable code">
                            <div className="mt-6 space-y-2">
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--color-primary)] mt-0.5">✓</span>
                                    <span className="text-sm">Proper component structure</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--color-primary)] mt-0.5">✓</span>
                                    <span className="text-sm">Comprehensive comments</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--color-primary)] mt-0.5">✓</span>
                                    <span className="text-sm">TypeScript-ready hooks</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--color-primary)] mt-0.5">✓</span>
                                    <span className="text-sm">Best practices followed</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </section>

                {/* Try It Now CTA */}
                <section className="
          relative
          bg-gradient-to-br from-[var(--color-surface)] via-[var(--color-bg)] to-[var(--color-surface)]
          border-2 border-[var(--color-border)]
          rounded-[2rem]
          shadow-[var(--shadow-xl)]
          p-12 md:p-16
          text-center
          overflow-hidden
          mb-20
        ">
                    <div className="absolute top-0 left-0 w-40 h-40 bg-[var(--color-primary)] opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-[var(--color-accent)] opacity-10 rounded-full translate-x-1/2 translate-y-1/2" />

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-black text-[var(--color-text)] mb-6">
                            🎨 Try Switching Themes
                        </h2>
                        <p className="text-xl text-[var(--color-text-muted)] mb-10 max-w-2xl mx-auto leading-relaxed">
                            Click on the theme buttons in the header (top right) to see the magic happen.
                            <br />
                            Your choice will be saved automatically!
                        </p>
                        <div className="flex items-center justify-center gap-4 flex-wrap">
                            <Button variant="primary" onClick={() => setTheme('gold')}>
                                🌟 Gold Theme
                            </Button>
                            <Button variant="secondary" onClick={() => setTheme('blue')}>
                                💙 Blue Theme
                            </Button>
                            <Button variant="secondary" onClick={() => setTheme('dark')}>
                                🌙 Dark Theme
                            </Button>
                            <Button variant="secondary" onClick={() => setTheme('emerald')}>
                                💚 Emerald Theme
                            </Button>
                            <Button variant="secondary" onClick={() => setTheme('rose')}>
                                🌹 Rose Theme
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="mt-20 text-center">
                    <div className="inline-flex flex-col items-center gap-3 bg-[var(--color-surface)] px-8 py-6 rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-md)]">
                        <p className="text-sm text-[var(--color-text-muted)] flex items-center gap-2">
                            Built with
                            <span className="text-red-500 text-lg animate-pulse">❤️</span>
                            using React, Vite, and Tailwind CSS v4
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-[var(--color-text-secondary)]">Current theme:</span>
                            <span className="font-bold text-lg bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                                {theme.charAt(0).toUpperCase() + theme.slice(1)}
                            </span>
                        </div>
                        <div className="text-xs text-[var(--color-text-muted)] mt-2">
                            © 2024 Theme Changer • Open Source • Educational Project
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}

export default App;
