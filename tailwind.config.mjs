/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        purple: {
          primary:  '#662e85',
          dark:     '#5c2978',
          darker:   '#47205d',
          light:    '#853cad',
          lightest: '#c8a3e1',
        },
        bg: {
          base:  '#121212',
          card:  '#1e1e1e',
          line:  '#2a2a2a',
        },
      },
      fontFamily: {
        sans:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono:    ['ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
