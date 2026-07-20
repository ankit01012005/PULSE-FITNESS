/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        onyx: '#0B0B0D',
        obsidian: '#16181D',
        'obsidian-hover': '#1F222A',
        emerald: '#00E676',
        leaf: '#4CAF50',
        muted: '#A0A0A0',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        emerald: '0 0 30px -5px rgba(0, 230, 118, 0.20)',
      },
    },
  },
  plugins: [],
};
