/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        temple: {
          dark: '#0f0b08',      // Rich dark background
          bronze: '#2c1e15',    // Dark bronze stone
          gold: '#c5a059',      // Sacred warm gold
          goldLight: '#e5c483', // Bright warm gold
          stone: '#5c544d',     // Weathered stone grey
          sand: '#dfd2bc',      // Soft temple sand
          ivory: '#fcfaf2',     // Elegant ivory/white
        }
      },
      fontFamily: {
        sinhala: ['"Abhaya Libre"', '"Noto Serif Sinhala"', 'serif'],
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'fade-in-slow': 'fadeIn 2s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}

