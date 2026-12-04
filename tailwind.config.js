/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030712',
          900: '#060B18',
          850: '#0A1224',
          800: '#0F1A34',
          700: '#162447',
          600: '#1F3360',
        },
        electric: {
          400: '#38BDF8',
          500: '#00D2FF',
          600: '#0284C7',
          neon: '#00F0FF',
        },
        circuit: {
          green: '#10B981',
          gold: '#F59E0B',
          glow: 'rgba(0, 210, 255, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(0, 210, 255, 0.25)',
        'glow': '0 0 25px rgba(0, 210, 255, 0.35)',
        'glow-lg': '0 0 40px rgba(0, 210, 255, 0.5)',
        'glow-circuit': '0 0 30px rgba(16, 185, 129, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'trace': 'trace 8s linear infinite',
      },
      keyframes: {
        trace: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
};
