/** @type {import('tailwindcss').Config} */
//
// ============ DEVIXO INDIA — DESIGN TOKENS (DARK / MOTION THEME) ============
// Saare colours / font yahin se control hote hain. Yahan value badlo,
// poori website mein change ho jayega.
//
//   text-navy   -> headings (ab light/white, kyunki background dark hai)
//   text-body   -> paragraph text (soft grey)
//   bg-brand    -> main action colour (amber glow)
//   border-line -> card & section borders (halka white)
//   bg-surface  -> footer / soft background
//   bg-card     -> card background
//   text-accent, bg-accent-tint -> page accent (product ke hisaab se, data/themes.js)
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050506", // page background
        navy: "#F5F5F7",
        body: "#A1A1AA",
        brand: { DEFAULT: "#F5A524", dark: "#D98A0B" },
        line: "rgba(255,255,255,0.10)",
        surface: "#0B0B0D",
        card: "#0E0E11",
        band: "#1A1308",
        clicknshare: "#A78BFA",
        net2school: "#60A5FA",
        // kiddywallet: "#34D399", // Kiddy Wallet commented out
        accent: "var(--accent)",
        "accent-tint": "var(--accent-tint)",
        "accent-soft": "var(--accent-soft)",
      },
      fontFamily: {
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: { content: "1216px" },
      fontSize: {
        hero: ["clamp(2.5rem, 1.2rem + 4.6vw, 5rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        h2: ["clamp(1.7rem, 1.1rem + 2vw, 2.7rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        lead: ["clamp(1rem, 0.9rem + 0.45vw, 1.25rem)", { lineHeight: "1.6" }],
      },
      boxShadow: {
        window: "0 10px 40px rgba(245, 165, 36, 0.25)",
        glow: "0 0 40px rgba(245, 165, 36, 0.35)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        pulseGlow: { "0%,100%": { opacity: ".75", transform: "scale(1)" }, "50%": { opacity: "1", transform: "scale(1.06)" } },
        flame: { "0%,100%": { transform: "scaleY(1) scaleX(1)" }, "50%": { transform: "scaleY(1.3) scaleX(.9)" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "spin-slow": "spinSlow 40s linear infinite",
        "pulse-glow": "pulseGlow 5s ease-in-out infinite",
        flame: "flame .35s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
