/** @type {import('tailwindcss').Config} */

import plugin from "tailwindcss/plugin";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ["Poppins"],
      },
      colors: {
        bg_base: "#F6F7FF",
        text_primary: "#3B3E45",
        primary: "#1643F3",
        cool: "#7E7877",
        danger: "#E6381E",
        warning: "#E1B905",
        success: "#15A961",
        info: "#0080E8",
      },
    },
  },
  plugins: [
    plugin(function ({ addBase, theme }) {
      addBase({
        body: {
          fontFamily: theme("fontFamily.body"),
          scrollBehavior: "smooth",
          backgroundColor: theme("colors.bg_base"),
          color: theme("colors.text_primary")
        },
        html: {
          scrollBehavior: "smooth",
        },
      });
    }),
  ],
}

