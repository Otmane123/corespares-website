/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A3A5C',
          light: '#244d7a',
          dark: '#122840',
        },
        brand: {
          orange: '#E87722',
          'orange-dark': '#c9661a',
        },
        gray: {
          light: '#F4F5F7',
          mid: '#8A94A6',
          body: '#2D3748',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
    },
  },
  plugins: [],
};
