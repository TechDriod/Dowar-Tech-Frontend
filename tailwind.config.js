/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          purple: '#b537f2',
          cyan: '#00f5ff',
          green: '#39ff14',
        },
        dark: {
          900: '#0a0a0f',
          800: '#12121a',
          700: '#1a1a26',
          600: '#22223a',
        },
      },
      fontFamily: {
        gaming: ['Orbitron', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 10px #b537f2, 0 0 20px #b537f2',
        'neon-cyan': '0 0 10px #00f5ff, 0 0 20px #00f5ff',
        'neon-green': '0 0 10px #39ff14, 0 0 20px #39ff14',
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { boxShadow: '0 0 5px #b537f2' },
          '50%': { boxShadow: '0 0 20px #b537f2, 0 0 40px #b537f2' },
        },
        glow: {
          '0%': { textShadow: '0 0 5px #b537f2' },
          '100%': { textShadow: '0 0 20px #b537f2, 0 0 30px #00f5ff' },
        },
      },
    },
  },
  plugins: [],
};
