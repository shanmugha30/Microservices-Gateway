/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        muted: "#737d91",
        brand: "#6558e8",
        "brand-dark": "#5144d1",
        canvas: "#f7f8fc",
      },
      boxShadow: {
        card: "0 12px 35px rgba(27, 38, 70, 0.06)",
      },
    },
  },
  plugins: [],
};
