import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1152px',
        '2xl': '1152px',
      },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0B0C',
          black: '#0B0B0C',
        },
        surface: {
          DEFAULT: '#0B0B0C',
          raised: '#111113',
          card: '#17171A',
          elevated: '#1E1E22',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(255, 255, 255, 0.16)',
        },
        smoke: {
          DEFAULT: '#8A8D93',
          light: '#B8BABF',
          muted: '#64676D',
          dim: '#2A2B2F',
        },
        cherry: {
          DEFAULT: '#C8102E',
          hover: '#E0203F',
          pressed: '#A50D25',
          subtle: 'rgba(200, 16, 46, 0.12)',
          border: 'rgba(200, 16, 46, 0.35)',
          glow: 'rgba(200, 16, 46, 0.18)',
        },
        primary: '#F5F5F6',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        pill: '9999px',
        card: '1rem',
        'card-lg': '1.5rem',
      },
      animation: {
        'fog-slow': 'fogDrift 34s ease-in-out infinite alternate',
        'fog-slower': 'fogDriftReverse 38s ease-in-out infinite alternate',
      },
      keyframes: {
        fogDrift: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '100%': { transform: 'translate3d(4%, -3%, 0) scale(1.06)' },
        },
        fogDriftReverse: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1.04)' },
          '100%': { transform: 'translate3d(-4%, 3%, 0) scale(0.98)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
