// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   theme: {
//     extend: {
//       fontFamily: {
//         sans: ['"Open Sans"', 'sans-serif'], // make Open Sans your default sans font
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', "sans-serif"], // Your default - perfect!
        display: ["Georgia", '"Times New Roman"', "Times", "serif"], // For headlines - great choice!
        serif: ["Georgia", '"Times New Roman"', "Times", "serif"], // Alternative - good!
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      fontSize: {
        // Card title sizes - financesbazar.com style
        "card-title": ["1.25rem", { lineHeight: "1.3", fontWeight: "700" }],
        "card-subtitle": ["1rem", { lineHeight: "1.4", fontWeight: "600" }],
        "card-description": [
          "0.875rem",
          { lineHeight: "1.5", fontWeight: "400" },
        ],
        "card-link": ["0.875rem", { lineHeight: "1.4", fontWeight: "600" }],

        // Responsive headline sizes
        "display-lg": ["1.5rem", { lineHeight: "1.2" }],
        "display-md": ["1.25rem", { lineHeight: "1.3" }],
        "display-sm": ["1.125rem", { lineHeight: "1.4" }],
      },
      colors: {
        primary: "#2563eb",
        secondary: "#64748b",
        accent: "#dc2626",
      },
      spacing: {
        card: "320px",
        "card-sm": "280px",
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        "card-hover":
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
    },
  },
  plugins: [],
};
