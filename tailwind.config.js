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
        soft: '0 4px 20px -2px rgba(29, 53, 179, 0.08)',
        card: '0 1px 3px rgba(15, 23, 42, 0.04), 0 6px 20px -4px rgba(15, 23, 42, 0.06)',
        elevated: '0 12px 32px -8px rgba(22, 40, 138, 0.16), 0 2px 6px rgba(15, 23, 42, 0.05)',
        glass: '0 8px 32px -4px rgba(15, 23, 42, 0.10)',
        'gold-glow': '0 8px 24px -4px rgba(251, 191, 36, 0.42)',
      },
    },
  },
  plugins: [],
};
