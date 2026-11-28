/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { burgundy: "#35110F", cream: "#F3E9DD", beige: "#D9C5B1", gold: "#B59A72", ivory: "#FAF5EE" },
      fontFamily: { serif: ['"Cormorant Garamond"', "Georgia", "serif"], sans: ["Jost", "system-ui", "sans-serif"] },
      letterSpacing: { luxe: "0.2em" },
    },
  },
  plugins: [],
};
