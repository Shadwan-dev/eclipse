/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          black: '#0B0B1A',
          deep: '#1A103C',
          purple: '#2D1B69',
          indigo: '#4A2C8A',
          star: '#F8F9FA',
        },
        lunar: {
          light: '#F0F0F0',
          dark: '#C0C0C0',
          shadow: '#8A8A8A',
          glow: '#FFF8E7',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.1)', // Define el color border aquí
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        display: ['var(--font-playfair)'],
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        meteor: 'meteor 5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        meteor: {
          '0%': { transform: 'rotate(215deg) translateX(0px)', opacity: 1 },
          '70%': { opacity: 1 },
          '100%': { transform: 'rotate(215deg) translateX(-500px)', opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};
