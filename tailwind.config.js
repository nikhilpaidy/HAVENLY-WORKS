export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ECFDF5',
          100: '#D6F5E5',
          200: '#AEEBC9',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#00A859',
          600: '#008C4A',
          700: '#0E6E46',
          800: '#0C4F33',
          900: '#0A3826',
          950: '#061F15'
        },
        gold: {
          50: '#ECFDF5',
          100: '#D6F5E5',
          200: '#AEEBC9',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#00A859',
          600: '#008C4A',
          700: '#0E6E46',
          800: '#0C4F33',
          900: '#0A3826'
        },
        forest: {
          canvas: '#FFFFFF',
          soft: '#F3F9F6',
          mint: '#E8F4EE',
          line: '#DCEAE3',
          muted: '#6B8579',
          body: '#3E594D',
          ink: '#091E15',
          deep: '#0A261B',
          darkBg: '#06140E',
          darkSurface: '#0A1F16',
          darkCard: '#0E2A1E',
          darkLine: '#1B4030'
        },
        obsidian: {
          50: '#F3F9F6',
          100: '#E8F4EE',
          200: '#DCEAE3',
          300: '#BDD4C8',
          400: '#8FA89C',
          500: '#6B8579',
          600: '#3E594D',
          700: '#1B4030',
          800: '#0E2A1E',
          850: '#0A1F16',
          900: '#0A261B',
          950: '#06140E'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif']
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      animation: {
        'spin-slow': 'spin 22s linear infinite',
        'marquee-slow': 'hwMarquee 32s linear infinite',
        'ken-burns': 'hwKenBurns 12s ease-out forwards',
        'float-gentle': 'hwFloat 5s ease-in-out infinite',
        'page-enter': 'hwPageEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards'
      },
      keyframes: {
        hwMarquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        hwKenBurns: {
          '0%': { transform: 'scale(1.0)' },
          '100%': { transform: 'scale(1.07)' }
        },
        hwFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        hwPageEnter: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};
