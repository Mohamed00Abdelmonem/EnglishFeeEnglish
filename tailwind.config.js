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
          surface: '#FAF8F4',
          emerald: '#10B981',
          coral: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(11, 21, 53, 0.08)',
        card: '0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)',
        elevated: '0 16px 36px -10px rgba(11, 21, 53, 0.18), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
        glass: '0 6px 20px rgba(11, 21, 53, 0.10)',
        'gold-glow': '0 10px 24px -6px rgba(245, 158, 11, 0.42)',
      },
    },
  },
  plugins: [],
};
