/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        nexus: {
          bg: '#05060a',
          surface: '#0c0e16',
          panel: '#121522',
          cyan: '#00f0ff',
          purple: '#9d4edd',
          blue: '#3b82f6',
          magenta: '#f72585',
        },
      },
      boxShadow: {
        neonCyan: '0 0 25px rgba(0, 240, 255, 0.35)',
        neonPurple: '0 0 25px rgba(157, 78, 221, 0.4)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.55)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
