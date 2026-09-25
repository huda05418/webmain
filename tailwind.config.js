export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#1a56db',
          hover: '#1e429f',
          light: '#3b82f6',
          dark: '#0f2771'
        },
        navy: {
          900: '#060d26',
          800: '#0b163f',
          700: '#10225c',
          600: '#18307e'
        },
        accent: {
          cyan: '#06b6d4',
          blue: '#3b82f6',
          purple: '#8b5cf6'
        }
      }
    },
  },
  plugins: [],
}
