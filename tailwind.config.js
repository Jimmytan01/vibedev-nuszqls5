/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          900: '#1c1614', // Very dark coffee background
          800: '#2c2420', // Card background
          700: '#423630', // Borders, hover
          400: '#a38f85', // Muted text
          100: '#f5ebe6', // Main text
        },
        amber: {
          400: '#fbbf24', // Caffeine active
          500: '#f59e0b', // Caffeine intense
        },
        rust: {
          500: '#b94b29', // Warning / high caffeine
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
