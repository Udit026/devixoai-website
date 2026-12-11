// ============ PAGE ACCENT THEMES (dark) ============
// Har page / product ka "accent" rang yahan se aata hai.
//   accent = eyebrow text, chip text, illustration ka main rang
//   tint   = hero illustration + CTA band ka background (bahut dark shade)
//   soft   = chhote chips / tiles ka background
export const themes = {
  brand:        { accent: "#F5A524", tint: "#17110A", soft: "#2A1D08" }, // default amber
  violet:       { accent: "#A78BFA", tint: "#130F1F", soft: "#201A33" },
  clicknshare:  { accent: "#A78BFA", tint: "#130F1F", soft: "#221A38" },
  net2school:   { accent: "#60A5FA", tint: "#0B1220", soft: "#13203A" },
  schoolmanagement: { accent: "#2DD4BF", tint: "#081716", soft: "#0F2826" }, // School Management (teal)
  // kiddywallet:  { accent: "#34D399", tint: "#0A1713", soft: "#10281F" }, // Kiddy Wallet commented out
};

export function themeVars(name = "brand") {
  const t = themes[name] || themes.brand;
  return { "--accent": t.accent, "--accent-tint": t.tint, "--accent-soft": t.soft };
}
