/** @type {import('tailwindcss').Config} */
const sharedConfig = require('@spiral/config').tailwind;

module.exports = {
  ...sharedConfig,
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
};