/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{html,js}",
    "./src/**/*.{html,js}",
    "./assets/**/*.{html,js}",
    "./*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        "on-tertiary": "#313030",
        "surface-container-high": "#1C1C1C",
        "surface-variant": "#262626",
        "on-tertiary-fixed-variant": "#474646",
        "on-secondary-fixed": "#1c1b1b",
        "inverse-surface": "#FAFAFA",
        "secondary-fixed-dim": "#A1A1A1",
        "secondary": "#A1A1A1",
        "surface-container-lowest": "#0A0A0A",
        "secondary-fixed": "#e5e2e1",
        "primary-container": "#B91C1C",
        "tertiary": "#A1A1A1",
        "on-surface-variant": "#A1A1A1",
        "surface": "#111111",
        "on-primary-fixed-variant": "#7F1D1D",
        "surface-dim": "#0A0A0A",
        "primary": "#DC2626",
        "on-primary-container": "#FFFFFF",
        "error-container": "#93000a",
        "secondary-container": "#1C1C1C",
        "on-error-container": "#ffdad6",
        "surface-bright": "#1A1A1A",
        "tertiary-container": "#262626",
        "on-error": "#690005",
        "background": "#0A0A0A",
        "on-secondary": "#313030",
        "on-surface": "#FAFAFA",
        "error": "#EF4444",
        "on-secondary-fixed-variant": "#474746",
        "on-primary-fixed": "#FFFFFF",
        "primary-fixed": "#FEE2E2",
        "tertiary-fixed": "#e5e2e1",
        "primary-fixed-dim": "#FCA5A5",
        "inverse-primary": "#DC2626",
        "surface-tint": "#DC2626",
        "surface-container-highest": "#262626",
        "surface-container": "#141414",
        "on-primary": "#FFFFFF",
        "on-background": "#FAFAFA",
        "outline-variant": "#1a1a1a",
        "inverse-on-surface": "#2f3131",
        "outline": "#1a1a1a",
        "surface-container-low": "#1a1c1c",
        "tertiary-fixed-dim": "#c8c6c5",
        "on-tertiary-fixed": "#1c1b1b",
        "on-secondary-container": "#b7b5b4",
        "on-tertiary-container": "#2a2a29",
        "surface-elevation": "#141416"
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        md: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px"
      },
      spacing: {
        gutter: "24px",
        "section-gap": "80px",
        "margin-mobile": "16px",
        unit: "4px",
        "container-max": "1280px"
      },
      fontFamily: {
        "code-sm": ["JetBrains Mono", "monospace"],
        "label-mono": ["JetBrains Mono", "monospace"],
        "headline-md-mobile": ["Inter", "sans-serif"],
        "body-base": ["JetBrains Mono", "monospace"],
        "display-lg": ["Inter", "sans-serif"],
        "headline-md": ["Inter", "sans-serif"],
        "headline-mono": ["JetBrains Mono", "monospace"]
      },
      fontSize: {
        "code-sm": ["12px", { lineHeight: "1.5", fontWeight: "400" }],
        "label-mono": ["14px", { lineHeight: "1.4", letterSpacing: "0.05em", fontWeight: "500" }],
        "headline-md-mobile": ["24px", { lineHeight: "1.2", fontWeight: "600" }],
        "body-base": ["14px", { lineHeight: "1.6", fontWeight: "400" }],
        "display-lg": ["56px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "1.2", fontWeight: "600" }]
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ]
};
