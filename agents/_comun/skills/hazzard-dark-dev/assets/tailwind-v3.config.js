/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0C',
        surface: {
          DEFAULT: '#141418',
          hover: '#1C1C22',
        },
        border: {
          subtle: '#26262E',
          strong: '#3F3F46',
        },
        accent: {
          DEFAULT: '#E11D48',
          hover: '#BE123C',
          text: '#FB7185',
          oxblood: '#B91C1C',
          signal: '#EF4444',
          neon: '#FF2E4C',
        },
        ink: {
          primary: '#F4F4F5',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'accent-glow': '0 0 24px rgba(225, 29, 72, 0.28)',
      },
    },
  },
  plugins: [],
};
