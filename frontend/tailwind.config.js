/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#020617',
          900: '#0f172a',
          850: '#1e293b',
          800: '#334155',
          750: '#475569',
          700: '#64748b',
          650: '#94a3b8',
          600: '#cbd5e1',
          500: '#e2e8f0',
          400: '#f1f5f9',
          300: '#f8fafc',
          200: '#ffffff',
          100: '#ffffff',
          50: '#ffffff',
        },
        navy: {
          950: '#002f5f',
          900: '#004fa0', // Exact Visiting Card Brand Blue
          850: '#03337a',
          800: '#03397d',
          750: '#044490',
          700: '#0056b3', // Visiting Card Ribbon Royal Blue
          650: '#026fc2',
          600: '#0284c7',
          500: '#0ea5e9',
          400: '#38bdf8',
          300: '#7dd3fc',
          200: '#bae6fd',
          100: '#e0f2fe',
          50: '#f0f9ff',
        },
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#fc6102', // Exact Visiting Card Brand Orange
          600: '#e05500',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        cyan: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#004fa0', // Remapped to Exact Brand Blue
          600: '#0056b3',
          700: '#03397d',
          800: '#004fa0',
          900: '#002f5f',
          950: '#010f26',
        },
        blue: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0056b3',
          600: '#004fa0',
          700: '#004fa0',
          800: '#003d7c',
          900: '#002f5f',
          950: '#010f26',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#fc6102', // Exact Brand Orange
          600: '#e05500',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        brand: {
          navy: '#004fa0', // Exact Visiting Card Brand Blue
          royal: '#0056b3', // Card Ribbon Blue
          blue: '#004fa0',
          orange: '#fc6102', // Exact Visiting Card Brand Orange
          surface: '#ffffff',
          card: '#ffffff',
          hover: '#f8fafc',
          border: '#e2e8f0',
          amber: '#ffaa00',
          gold: '#ffc107',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          400: '#4ade80',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '300px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-up': 'fadeUp 0.6s ease-out',
        'slide-in': 'slideIn 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};
