/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0F0F13',
          secondary: '#1A1A24',
          card: '#1E1E2E',
          hover: '#252535',
        },
        border: '#2E2E45',
        primary: {
          DEFAULT: '#7C5CFC',
          hover: '#6B4EE6',
        },
        accent: '#00D4AA',
        danger: '#FF5C5C',
        warning: '#FFB347',
        success: '#4CAF82',
        text: {
          primary: '#EAEAF5',
          secondary: '#8B8BA7',
          disabled: '#4A4A6A',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
