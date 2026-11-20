/** @type {import('tailwindcss').Config} */
//
// ============ DEVIXO INDIA — DESIGN TOKENS ============
// Saare colours / font yahin se control hote hain. Yahan value badlo,
// poori website mein change ho jayega.
//
// Naam jo use hote hain (Tailwind classes):
//   text-navy      -> headings (dark navy)
//   text-body      -> paragraph text
//   bg-brand       -> main button / action blue
//   border-line    -> card & section borders
//   bg-surface     -> footer / soft background
//   bg-card        -> card background
//   text-accent, bg-accent-tint -> page ka "accent" (product ke hisaab se badalta hai,
//                                  vo CSS variables index.css + data/themes.js se aate hain)
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#151C3D",
        body: "#4C5772",
        brand: {
          DEFAULT: "#344CD4",
          dark: "#283CAE",
        },
        line: "#DCE3F4",
        surface: "#F4F6FF",
        card: "#F9FAFF",
        band: "#EAEBFC",
        // Product accent colours (direct use ke liye)
        clicknshare: "#6844C5",
        net2school: "#2359B6",
        kiddywallet: "#146B62",
        // Page accent — values CSS variables se aati hain (see index.css)
        accent: "var(--accent)",
        "accent-tint": "var(--accent-tint)",
        "accent-soft": "var(--accent-soft)",
      },
      fontFamily: {
        // DM Sans (Google Fonts) — index.html mein load hota hai
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1216px", // mockup ka content column
      },
      fontSize: {
        // Fluid sizes: mobile -> desktop (mockup: hero 37px -> 67px, section 25px -> 37px)
        hero: ["clamp(2.2rem, 1.2rem + 3vw, 3.75rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        h2: ["clamp(1.55rem, 1.1rem + 1.6vw, 2.3rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        lead: ["clamp(1rem, 0.9rem + 0.45vw, 1.3rem)", { lineHeight: "1.6" }],
      },
      boxShadow: {
        window: "0 10px 30px rgba(52, 76, 212, 0.10)",
      },
    },
  },
  plugins: [],
};
