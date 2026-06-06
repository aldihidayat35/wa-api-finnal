/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#10B981',
          dark: '#059669',
        },
        teal: {
          dark: '#0F2D3A',
          deep: '#082833',
          black: '#05202A',
        },
        app: {
          bg: '#F7F9FB',
          surface: '#FFFFFF',
          border: '#E5E7EB',
          borderSoft: '#EEF2F7',
          text: '#111827',
          muted: '#667085',
          placeholder: '#98A2B3',
        },
      },
      boxShadow: {
        soft: '0 4px 16px rgba(15, 23, 42, 0.06)',
        card: '0 8px 24px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
}
