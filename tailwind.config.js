/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#080B12',
          card: '#111827',
          cardHover: '#161F30',
          secondary: '#0D131F',
          tertiary: '#1A2333',
        },
        ghost: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          glow: 'rgba(139, 92, 246, 0.4)',
        },
        eco: {
          DEFAULT: '#22C55E',
          glow: 'rgba(34, 197, 94, 0.35)',
          dark: '#15803D',
          light: '#4ADE80',
        },
        alert: {
          red: '#EF4444',
          amber: '#F59E0B',
          green: '#22C55E',
          purple: '#8B5CF6',
        }
      },
      boxShadow: {
        'ghost-glow': '0 0 25px -5px rgba(139, 92, 246, 0.35)',
        'ghost-sm': '0 0 12px 0 rgba(139, 92, 246, 0.25)',
        'eco-glow': '0 0 25px -5px rgba(34, 197, 94, 0.35)',
        'red-glow': '0 0 25px -5px rgba(239, 68, 68, 0.35)',
        'amber-glow': '0 0 25px -5px rgba(245, 158, 11, 0.35)',
        'card-elevated': '0 10px 30px -10px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ghost-float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
