
/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './*.html',
    './assets/js/**/*.js'
  ],

  theme: {
    extend: {
    colors: {
  wine: '#253D32',
  lake: '#788675',
  mustard: '#B49A70',
  wool: '#F5F1E9',
  cacao: '#292722',
  terracotta: '#B86A4A'
},
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Nunito', 'sans-serif']
      }
    }
  },

  plugins: []
};
