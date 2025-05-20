/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#79B796",
        secondary: "#C5E3C7",
        textPrimary: "#454545",
        textSecondary: "#A1A1A1",
        background: "#FEFDF6",
        gray: "#E2E2E2",
        notice: "#FF5151",
      },
      fontFamily: {
        custom: ['insungitCutelivelyjisu'],
      },
    },
  },
  plugins: [],
}
