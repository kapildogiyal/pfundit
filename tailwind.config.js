/** @type {import('tailwindcss').Config} */
// NOTE: All design tokens live in src/index.css @theme block (Tailwind v4 CSS-first).
// This file only handles content scanning and plugin registration.
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  plugins: [],
}
