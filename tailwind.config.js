export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 24px 80px rgba(56, 189, 248, 0.14)'
      },
      colors: {
        brand: {
          500: '#60a5fa',
          600: '#3b82f6',
          700: '#1d4ed8'
        }
      }
    }
  },
  plugins: []
};
