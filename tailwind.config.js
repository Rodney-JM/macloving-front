/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#FAF6F1',
        blush:  '#F0D9CE',
        blush2: '#E8CFC3',
        rose:   '#C97B6A',
        'rose-light': '#F5E8E3',
        warm:   '#8B5E52',
        deep:   '#2C1F1A',
        muted:  '#9E8880',
        border: '#EDE5DE',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
