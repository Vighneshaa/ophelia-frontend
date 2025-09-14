/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          100: "#f5f2eb", // A light beige
          200: "#e9e0d4",
          300: "#d2b48c", // A tan/brown color
          500: "#a56a42",
          700: "#6b4226",
        },
        beige: "#F5F5DC",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-cormorant-garamond)"],
      },
    },
  },
  plugins: [],
};

export default config; 