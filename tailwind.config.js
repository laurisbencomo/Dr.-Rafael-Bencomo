/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        mist: '#F4F6F9',
        line: {
          DEFAULT: '#E3E8EF',
          strong: '#CBD3DE',
        },
        ink: '#0B1220',
        navy: {
          DEFAULT: '#172A4F',
          line: '#26395F',
        },
        slate: '#475569',
        fog: '#A9B4C7',
        raspberry: {
          DEFAULT: '#B4235A',
          soft: '#F59AB8',
          wash: '#FBEFF3',
        },
        live: '#16A34A',
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        hero: '24px',
        bento: '16px',
        inner: '12px',
        control: '10px',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
};
