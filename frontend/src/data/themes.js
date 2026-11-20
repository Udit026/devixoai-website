// ============ PAGE ACCENT THEMES ============
// Har page / product ka "accent" rang yahan se aata hai.
// Page ko <PageHero theme="clicknshare" /> jaise pass karte hain (components/Page.jsx dekho).
// Naya rang chahiye? Yahan ek naya entry jodo.
//
//   accent = eyebrow text, chip text, illustration ka main rang
//   tint   = hero illustration + CTA band ka background
//   soft   = chhote chips / tiles ka background

export const themes = {
  brand:        { accent: "#344CD4", tint: "#EAEBFC", soft: "#DFE2FB" }, // default blue
  violet:       { accent: "#4B3FC9", tint: "#EFEBFC", soft: "#E2DCF9" }, // Industries etc.
  clicknshare:  { accent: "#6844C5", tint: "#EFE9FC", soft: "#E3D9F8" },
  net2school:   { accent: "#2359B6", tint: "#E6F0FD", soft: "#D5E5FB" },
  kiddywallet:  { accent: "#146B62", tint: "#E3F5EF", soft: "#CDEBE2" },
};

// CSS variables bana deta hai (inline style ke liye)
export function themeVars(name = "brand") {
  const t = themes[name] || themes.brand;
  return { "--accent": t.accent, "--accent-tint": t.tint, "--accent-soft": t.soft };
}
