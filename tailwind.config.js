/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  theme: {
    extend: {
      colors: {
        dark: "#0b0b0b",
        gold: "#f4c430",
      },
    },
  },
  plugins: [],
};
