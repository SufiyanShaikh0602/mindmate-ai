/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fbf9',
          100: '#d4f3ed',
          200: '#a9e7db',
          300: '#75d4c4',
          400: '#45bba8',
          500: '#2a9d8f',
          600: '#1f7d72',
          700: '#1c635b',
          800: '#1a4f49',
          900: '#19423e',
        },
        calm: {
          50: '#f4f6fb',
          100: '#e7ecf7',
          200: '#cfd9ef',
          300: '#a9bce0',
          400: '#7c97cc',
          500: '#5b78b8',
          600: '#465e9b',
          700: '#3a4c7d',
          800: '#324068',
          900: '#2c3859',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
    },
  },
  plugins: [],
}
