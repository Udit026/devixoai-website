// ============ SITE-WIDE DATA ============
// Navbar, Footer aur global text yahin se aata hai.
// Koi link/naam badalna ho to sirf yahan badlo.

export const site = {
  name: "Devixo India",
  tagline: "Software products, AI automation and custom development.",
  // TODO: apna asli scheduling link (Calendly / Google Calendar etc.) yahan daalo.
  // Khaali chhodoge to "Schedule a consultation" button contact form par le jayega.
  schedulingUrl: "",
  // Footer mein dikhne wala address
  address: "185 Raja Garden, New Delhi, Delhi 110015, India",
  // Footer ke social links (khaali "" chhodoge to icon nahi dikhega)
  social: {
    facebook: "https://www.facebook.com/Devixoindia/",
    instagram: "https://www.instagram.com/devixoindia/",
  },
};

// Header ke links (order mockup ke hisaab se)
export const navLinks = [
  { name: "Products", path: "/products" },
  { name: "AI & Automation", path: "/ai-automation" },
  { name: "Software", path: "/software-development" },
  { name: "Industries", path: "/industries" },
  { name: "Technology", path: "/technology" },
  { name: "About", path: "/about" },
];

// Header ka right-side button
export const navCta = { name: "Get in touch", path: "/contact" };

// Footer ke links
export const footerLinks = [
  { name: "Products", path: "/products" },
  { name: "AI & Automation", path: "/ai-automation" },
  { name: "Software", path: "/software-development" },
  { name: "Industries", path: "/industries" },
  { name: "Technology", path: "/technology" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  // Privacy page ready hone par ye line uncomment karo:
  // { name: "Privacy", path: "/privacy" },
];
