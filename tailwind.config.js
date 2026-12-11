/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
      extend: {
        colors: {
          ocean: {
            900: "#062C30",   // 60% Dominante
            700: "#0B6B6E",   // 30% Secundario
            500: "#0FA3A8",   // 30% Secundario
            300: "#2EC4C7",   // 10% Acento
            100: "#82ECE4",   // 10% Acento
            50:  "#D9FAF7",   // Texto claro
          },
        },
        fontFamily: {
          display: ["'Space Grotesk'", "sans-serif"],
          body: ["'Inter'", "sans-serif"],
          mono: ["'JetBrains Mono'", "monospace"],
        },
        animation: {
          'glow': 'glow 3s ease-in-out infinite alternate',
          'float': 'float 6s ease-in-out infinite',
          'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        keyframes: {
          glow: {
            '0%': { boxShadow: '0 0 20px rgba(46, 196, 199, 0.3)' },
            '100%': { boxShadow: '0 0 40px rgba(46, 196, 199, 0.7)' },
          },
          float: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' },
          },
        },
        backgroundImage: {
          'grid-pattern': "linear-gradient(to right, rgba(46,196,199,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(46,196,199,0.05) 1px, transparent 1px)",
        },
      },
    },
    plugins: [],
  }