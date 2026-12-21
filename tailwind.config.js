/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0f172a",
        deepPurple: "#1e1b4b",
        indigoGlow: "#312e81",
        skyAccent: "#0ea5e9",
        cyanLight: "#38bdf8",
      },
    },
  },
  plugins: [],
};
