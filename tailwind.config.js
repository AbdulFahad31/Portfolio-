/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#E8B34C', // Warm Amber / Gold
          hover: '#F0BE5E',
          light: '#2A2418',
          subtle: '#3A311F',
          muted: 'rgba(232, 179, 76, 0.12)',
        },
        ink: {
          900: '#F2F0EC', // Warm Off-White (Primary text)
          800: '#E4E1DB',
          700: '#C5C2BA',
          600: '#9E9B93', // Muted body text
          500: '#78756D',
          400: '#5A5852',
        },
        surface: {
          DEFAULT: '#131317', // Deep rich charcoal background
          subtle: '#17171D',  // Subtle section background
          panel: '#1C1C24',   // Elevated card panel
          panelHover: '#22222C',
          border: '#2A2A36',  // Hairline subtle border
          borderLight: '#383848',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
