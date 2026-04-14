/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light-mode hardcoded defaults — overridden in index.css via CSS vars
        base: '#f5f5f7',
        surface: '#ffffff',
        'surface-2': '#f5f5f7',
        'surface-3': '#e8e8ed',
        border: '#d2d2d7',
        'border-bright': '#c7c7cc',

        // primary uses space-separated RGB vars so text-primary/60 works
        primary: 'rgb(var(--text-primary) / <alpha-value>)',

        blue: {
          DEFAULT: '#0000FF',
          dim: '#0000CC',
          bright: '#3333FF',
          glow: 'rgba(0,0,255,0.25)',
        },
        neon: {
          DEFAULT: '#CCFF00',
          dim: '#AADD00',
        },
        muted: '#666666',
        subtle: '#888888',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'blue-glow': '0 0 20px rgba(0, 0, 255, 0.3), 0 0 40px rgba(0, 0, 255, 0.1)',
        'blue-glow-lg': '0 0 40px rgba(0, 0, 255, 0.4), 0 0 80px rgba(0, 0, 255, 0.15)',
        'neon-glow': '0 0 20px rgba(204, 255, 0, 0.4), 0 0 40px rgba(204, 255, 0, 0.15)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
