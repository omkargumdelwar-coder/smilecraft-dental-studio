/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          deep: '#0D1E17',
          rich: '#132A21',
          DEFAULT: '#173429',
          soft: '#24473A'
        },
        ivory: {
          DEFAULT: '#FAF7F1',
          elevated: '#FDFBF7'
        },
        beige: '#EFE8DB',
        travertine: '#E5DCCB',
        gold: {
          DEFAULT: '#C29E5E',
          bright: '#D4B57B',
          deep: '#9D7B40',
          pale: '#EAD8B7'
        },
        ink: {
          DEFAULT: '#17221D',
          muted: '#535E58',
          dark: '#F7F3EA'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif']
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(13, 30, 23, 0.16)',
        card: '0 18px 40px -20px rgba(13, 30, 23, 0.14)',
        float: '0 16px 36px -10px rgba(13, 30, 23, 0.38)'
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
