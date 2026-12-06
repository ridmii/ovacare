/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ovacare: {
          bg: '#12111E',
          bgSecondary: '#171524',
          card: '#1C192B',
          elevated: '#242037',
          border: '#302B43',
          purple: '#908BFA',
          secondary: '#B18CF5',
          deep: '#B18CF5',
          pink: '#F18BAF',
          coral: '#F17F91',
          text: '#F4F0FA',
          textSecondary: '#B8B1CC',
          muted: '#888197',
          navy: '#F4F0FA',
          gray: '#B8B1CC',
          light: '#12111E',
          success: '#58C995',
          warning: '#F3BE73',
          error: '#F17F91',
        }
      },
      backgroundImage: {
        'ovacare-gradient': 'linear-gradient(110deg, #908BFA 0%, #B18CF5 55%, #F18BAF 100%)',
        'ovacare-gradient-subtle': 'linear-gradient(110deg, rgba(144, 139, 250, 0.14) 0%, rgba(177, 140, 245, 0.10) 55%, rgba(241, 139, 175, 0.12) 100%)',
        'ovacare-radial': 'radial-gradient(ellipse at top, rgba(144, 139, 250, 0.14), transparent 60%)',
      },
      boxShadow: {
        'ovacare-card': '0 12px 32px -8px rgba(0, 0, 0, 0.45)',
        'ovacare-glow': '0 0 28px -6px rgba(144, 139, 250, 0.35)',
        'ovacare-pink-glow': '0 0 28px -6px rgba(241, 139, 175, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [],
}
