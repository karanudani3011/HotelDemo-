/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#f9f3e6',
          200: '#f0e3c5',
          300: '#e5cd9b',
          400: '#d8b46b',
          500: '#c5a059', // Metallic warm gold accent
          600: '#a68241',
          700: '#856434',
          800: '#6d502d',
          900: '#594127',
        },
        navy: {
          800: '#151d33',
          900: '#0b132b',
          950: '#070c1c',
        },
        sand: {
          50: '#fbfaf8',
          100: '#f5f2eb',
          200: '#e8e2d4',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
