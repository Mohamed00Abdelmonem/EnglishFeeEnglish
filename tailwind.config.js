/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#16288A',
          primary: '#1D35B3',
          electric: '#2546E8',
          navy: '#1E3A8A',
          gold: '#FBBF24',
          surface: '#F7F8FA',
          emerald: '#10B981',
          coral: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04)',
        card: '0 1px 2px rgba(15, 23, 42, 0.05)',
        elevated: '0 4px 14px -2px rgba(15, 23, 42, 0.08)',
        glass: '0 2px 8px rgba(15, 23, 42, 0.06)',
        'gold-glow': '0 1px 3px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
