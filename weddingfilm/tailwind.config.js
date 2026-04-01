/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#87A878',
          dark:    '#6B8A5C',
          light:   '#A8BE9C',
          50:      '#F4F7F2',
          100:     '#E8F0E5',
        },
        navy: {
          DEFAULT: '#2C3E50',
          dark:    '#1A252F',
          light:   '#34495E',
          50:      '#F8F9FA',
          100:     '#ECF0F1',
        },
        pearl: {
          DEFAULT: '#FAF9F6',
          dark:    '#F0EDE6',
        },
        sandstone: {
          DEFAULT: '#D4A574',
          dark:    '#B8935F',
        },
        bronze: {
          DEFAULT: '#8B6914',
          light:   '#A17D1A',
        },
        charcoal: {
          DEFAULT: '#2C2C2C',
          mid:     '#404040',
        },
        stone: {
          DEFAULT: '#8B8680',
          light:   '#B5B0AA',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter:    ['Inter', 'sans-serif'],
      },
      fontSize: {
        '10xl': ['10rem',  { lineHeight: '0.88' }],
        '9xl':  ['8rem',   { lineHeight: '0.9'  }],
        '8xl':  ['6rem',   { lineHeight: '0.92' }],
      },
      letterSpacing: {
        'widest-2': '0.2em',
        'widest-3': '0.3em',
      },
      backgroundImage: {
        'sage-gradient': 'linear-gradient(135deg, #87A878, #D4A574)',
        'navy-gradient':  'linear-gradient(135deg, #2C3E50, #34495E)',
        'pearl-gradient':  'linear-gradient(180deg, rgba(44,44,44,0.7) 0%, rgba(44,44,44,0.2) 50%, rgba(44,44,44,0.6) 100%)',
      },
      animation: {
        'ken-burns':    'kenBurns 22s ease-in-out infinite',
        'float-slow':   'floatSlow 8s ease-in-out infinite',
        'film-scroll':  'filmScroll 30s linear infinite',
        'subtitle':     'subtitleEnter 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      transitionTimingFunction: {
        'film': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};