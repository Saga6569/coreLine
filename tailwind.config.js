/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Добавляем утилиту для обрезки текста
      lineClamp: {
        3: '3',
      }
    },
  },
  plugins: [],
}
