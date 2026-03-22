/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6B1D15',
          light: '#828A6C'
        },
        secondary: '#828A6C',
        cta: '#22C55E',
        background: '#F0FDFA',
        text: '#134E4A'
      },
      fontFamily: {
        heading: ['Lora', 'serif'],
        body: ['Raleway', 'sans-serif'],
      },
      boxShadow: {
        'soft': '-5px -5px 15px rgba(255, 255, 255, 0.8), 5px 5px 15px rgba(0, 0, 0, 0.05)',
        'soft-inner': 'inset -5px -5px 15px rgba(255, 255, 255, 0.8), inset 5px 5px 15px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
