# Devixo India — Website (Redesign)

Stack: **React (Vite) + Tailwind CSS + Framer Motion** (pehle jaisa hi).
Design: white + periwinkle, navy text, blue `#344CD4`, font DM Sans.

## Chalane ke liye
```
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> frontend/dist
```

## Folder structure (pehle jaisa, bas data/ aur services/ naye hain)
```
frontend/
  index.html                  <- font (DM Sans), default title
  tailwind.config.js          <- COLOURS / FONT / SIZES (yahin se poori site ka look badalta hai)
  src/
    index.css                 <- shared classes: .btn-primary, .card, .section, .cta-band, .input-field ...
    App.jsx                   <- saare 11 routes
    layouts/MainLayout.jsx    <- Header + page + Footer
    components/
      Navbar.jsx  Footer.jsx  Logo.jsx  Button.jsx  Seo.jsx
      Page.jsx        <- har page ko wrap karta hai (title, description, accent theme)
      PageHero.jsx    <- har page ka top block (eyebrow, heading, buttons, illustration)
      HeroArt.jsx     <- hero illustration (SVG)
      Section.jsx  Card.jsx  CardGrid.jsx  CTAStrip.jsx
      ProductCard.jsx  ProductMark.jsx
      Reveal.jsx  ScrollToTop.jsx
    data/
      site.js         <- NAVBAR / FOOTER links, tagline, scheduling link
      products.js     <- ClicknShare / Net2school / Kiddy Wallet ka POORA content
      themes.js       <- page/product accent colours
    services/inquiry.js  <- contact form backend connection
    pages/
      Home.jsx  About.jsx  Products.jsx  AIAutomation.jsx  SoftwareDevelopment.jsx
      Industries.jsx  Technology.jsx  Contact.jsx  NotFound.jsx
      products/ClicknShare.jsx  Net2school.jsx  KiddyWallet.jsx  ProductPage.jsx
```

## Kaunsi cheez kahan badlein?
| Kya badalna hai | Kahan |
|---|---|
| Blue / navy / border colour, font, text sizes | `tailwind.config.js` |
| Menu ke links, "Get in touch" button, footer links, tagline | `src/data/site.js` |
| Product ka text (card, hero, sections, demo questions) | `src/data/products.js` |
| Kisi page ka text (Home, About, AI, Software, Industries, Technology) | us page ki file ke upar wale arrays / JSX |
| Page ka SEO title / meta description | us page mein `<Page title="" description="">` |
| Product pages ka layout (teeno ka ek saath) | `src/pages/products/ProductPage.jsx` |
| Hero illustration | `components/HeroArt.jsx` |
| Logo (asli logo lagana ho) | `components/Logo.jsx` (andar comment hai) |
| Naya page | `pages/` mein file -> `App.jsx` mein `<Route>` -> `data/site.js` mein link |
| Naya accent colour | `src/data/themes.js` |

## Contact form
- Fields, dropdown options aur error messages: `src/pages/Contact.jsx`
- Prefill links: `/contact?interest=ai|software|demo|consulting` aur `&product=clicknshare|net2school|kiddy-wallet`
- **Backend abhi connected nahi hai.** `frontend/.env` banao:
  `VITE_INQUIRY_ENDPOINT=https://your-endpoint` (Formspree / Getform / apna API — JSON POST).
  Jab tak ye set nahi hota, production mein form "couldn't send" error dikhata hai (jhoota success nahi).
  `npm run dev` mein test ke liye success simulate hota hai.
- "Schedule a consultation": `site.schedulingUrl` (src/data/site.js) mein Calendly/Google link daalo.
  Khaali ho to button form tak scroll karta hai.

## Launch se pehle (blueprint ke hisaab se)
- Product owner se claims confirm karo (ClicknShare accuracy/consent, Net2school modules, Kiddy Wallet payments).
- Asli product screenshots, official logo, Privacy page aur scheduling link.
- Purane site ke URLs ke liye 301 redirects, sitemap.xml, robots.txt.
