/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          black: '#0A0A0A',
          white: '#F5F5F7',
          accent: '#FF3B00',
          muted: '#1C1C1E',
          gray: '#6E6E73',
          border: '#2C2C2E',
        }
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' }
        },
        glow: {
          from: { boxShadow: '0 0 20px rgba(255,59,0,0.3)' },
          to: { boxShadow: '0 0 40px rgba(255,59,0,0.6)' }
        }
      }
    }
  },
  plugins: []
}
