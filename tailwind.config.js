/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FDF4F5',
        petal: '#F7DCE1',
        blush: '#F4CDD5',
        sage: {
          DEFAULT: '#869A7B',
          dark: '#6F8265',
          light: '#A5B59B',
          mist: '#C3CCB8',
        },
        rosegold: {
          DEFAULT: '#D4A59A',
          light: '#E6C6BD',
          dark: '#B88477',
        },
        gold: {
          DEFAULT: '#C9A45C',
          warm: '#C59656',
          light: '#E2C98A',
          dark: '#A57E38',
        },
        plum: '#5D3B44',
        mauve: '#8E6D76',
      },
      fontFamily: {
        script: ['"Pinyon Script"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        label: ['Cinzel', 'Montserrat', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Serif Devanagari"', 'serif'],
      },
      boxShadow: {
        arch: '0 14px 40px -12px rgba(93, 59, 68, 0.14), 0 4px 14px -4px rgba(212, 165, 154, 0.25)',
        soft: '0 10px 30px -10px rgba(93, 59, 68, 0.12)',
        frame: '0 20px 55px -15px rgba(93, 59, 68, 0.22)',
        gold: '0 8px 28px -8px rgba(201, 164, 92, 0.35)',
        pill: '0 8px 22px -6px rgba(134, 154, 123, 0.45)',
      },
    },
  },
  plugins: [],
}
