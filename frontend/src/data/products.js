// ============ PRODUCTS DATA ============
// Teeno products ka poora content yahin hai. Home, Products, Industries aur
// teeno product pages (pages/products/*.jsx) yahin se data lete hain.
// Text badalna ho to sirf yahan badlo — har jagah automatically update ho jayega.
//
// Note: sab capability descriptions screenshot-based hain. Publish karne se pehle
// product owner se confirm karo (accuracy, security, availability wagairah).

const demoQuestionsTitle = "Questions to bring to your demo";

export const products = [
  {
    slug: "clicknshare",
    name: "ClicknShare",
    letter: "C",
    theme: "clicknshare",
    path: "/products/clicknshare",
    // ---- Card text (Home page) ----
    shortDesc: "AI-assisted school event photo sharing.",
    // ---- Card text (Products page) ----
    listDesc:
      "For schools and parents sharing event photos. AI-assisted face recognition is the matching capability described in the product brief.",
    // ---- SEO ----
    seoTitle: "ClicknShare — School Event Photo Sharing",
    metaDescription:
      "Explore ClicknShare, an AI-assisted school event photo sharing product for schools and parents. Ask for a walkthrough of photo matching and delivery.",
    // ---- Hero ----
    eyebrow: "School event media",
    title: "Help parents find school event photos.",
    text: "ClicknShare uses face recognition to match school event photos for sharing with parents.",
    art: { tiles: "photos", labels: ["Event gallery", "Photo matching", "Parent sharing"], caption: "Event photo concept · Illustrative" },
    // ---- Sections ----
    intro: {
      title: "From event galleries to relevant photos",
      text: "A school event can generate hundreds of photos. ClicknShare is designed to help schools share relevant images with parents without relying on families to browse an entire gallery.",
    },
    features: {
      title: "What ClicknShare is designed for",
      cols: 3,
      items: [
        { title: "School event media", text: "Share photos from events such as sports days and school performances." },
        { title: "AI-assisted matching", text: "Use face recognition to identify relevant photos in a school event gallery." },
        { title: "Parent photo sharing", text: "Give families a way to receive photos relevant to them." },
      ],
    },
    workflow: {
      title: "How the workflow fits together",
      cols: 3,
      items: [
        { title: "Event photos", text: "Start with the images captured at a school event." },
        { title: "Photo matching", text: "Use face recognition to help identify relevant images." },
        { title: "Parent sharing", text: "Share the matched event photos with families." },
      ],
    },
    who: {
      title: "Who it’s for",
      text: "ClicknShare is designed for schools that coordinate event media and parents who want to find their child’s event photos.",
    },
    questions: {
      title: demoQuestionsTitle,
      items: [
        { title: "How are photos matched?", text: "Face recognition helps identify relevant event images. Ask to see how the product handles an uncertain match." },
        { title: "What does a school need before using it?", text: "Ask the product team to walk through setup, consent, access, retention and deletion for your use case." },
        { title: "Who can access matched photos?", text: "Ask to see the access rules and delivery process for staff and families." },
      ],
    },
    cta: {
      title: "See the school event workflow",
      text: "Bring an event example and ask for a walkthrough of photo matching and parent sharing.",
      label: "Request a demo",
    },
  },

  {
    slug: "net2school",
    name: "Net2school",
    letter: "N",
    theme: "net2school",
    path: "/products/net2school",
    shortDesc: "School administration, attendance, academic tracking and communication.",
    listDesc:
      "For administrators, educators and parents. Bring school administration, attendance, academic tracking and communication into one platform.",
    seoTitle: "Net2school — School Management Software",
    metaDescription:
      "Explore Net2school for school administration, attendance, academic tracking and communication among schools, educators and parents.",
    eyebrow: "School management",
    title: "Connect the work behind a school day.",
    text: "Net2school brings school administration, attendance, academic tracking and communication into one platform.",
    art: { tiles: "bars", labels: ["Attendance", "Academics", "School updates"], caption: "School operations concept · Illustrative" },
    intro: {
      title: "Put related school tasks in one place",
      text: "When attendance records, academic updates and parent communications are scattered, staff and families have more places to check. Net2school is designed to bring those tasks together.",
    },
    features: {
      title: "Four areas of school operations",
      cols: 2,
      items: [
        { title: "Administration", text: "Centralise day-to-day school administration in a single platform." },
        { title: "Attendance", text: "Bring attendance tracking into the school’s wider administrative workflow." },
        { title: "Academic tracking", text: "Follow academic information alongside other school records." },
        { title: "Communication", text: "Keep school, educator and parent communication within the same product." },
      ],
    },
    workflow: {
      title: "A school-day walkthrough",
      cols: 3,
      items: [
        { title: "School records", text: "Start with an attendance or academic update." },
        { title: "Staff workflow", text: "See where administrators and educators work with that information." },
        { title: "Family communication", text: "Ask the team to show how an update reaches parents." },
      ],
    },
    who: {
      title: "Who it’s for",
      text: "School administrators, educators and parents who need a clearer way to keep up with school operations and communications.",
    },
    questions: {
      title: demoQuestionsTitle,
      items: [
        { title: "Can we start with attendance?", text: "Ask the team how modules are configured and which functions can be introduced first." },
        { title: "Can we move existing records?", text: "Bring a sample of your current data format so the team can assess migration options." },
        { title: "What can each user see?", text: "Ask to see the experience for administrators, teachers and parents." },
      ],
    },
    cta: {
      title: "Walk through a real school day",
      text: "Choose one task, such as taking attendance or communicating an academic update, and ask to see it end to end.",
      label: "Request a demo",
    },
  },

  {
    slug: "kiddy-wallet",
    name: "Kiddy Wallet",
    letter: "K",
    theme: "kiddywallet",
    path: "/products/kiddy-wallet",
    shortDesc: "Financial literacy and pocket-money management for children and families.",
    listDesc:
      "For children and families. Introduce digital money management through everyday pocket-money and saving conversations.",
    seoTitle: "Kiddy Wallet — Pocket Money & Financial Literacy",
    metaDescription:
      "Explore Kiddy Wallet, a tool designed to introduce children and families to pocket-money management, digital money and saving habits.",
    eyebrow: "Family financial literacy",
    title: "Make pocket money a chance to learn.",
    text: "Kiddy Wallet helps children and families explore digital money management, pocket money and saving habits together.",
    art: { tiles: "circles", labels: ["Pocket money", "Money choices", "Saving habits"], caption: "Money learning concept · Illustrative" },
    intro: {
      title: "Make money easier to talk about",
      text: "Pocket money offers a practical starting point for discussing how to plan, make choices and save. Kiddy Wallet is designed to help families make those lessons part of everyday life.",
    },
    features: {
      title: "What families can explore",
      cols: 3,
      items: [
        { title: "Pocket money", text: "Give children a familiar context for learning about money management." },
        { title: "Financial literacy", text: "Use everyday decisions to start conversations about spending and saving." },
        { title: "Saving habits", text: "Help children think ahead about what they want to set money aside for." },
      ],
    },
    workflow: {
      title: "A family learning scenario",
      cols: 3,
      items: [
        { title: "Talk about pocket money", text: "Start with an amount your family already discusses." },
        { title: "Discuss a choice", text: "Talk through what to spend now and what to save for later." },
        { title: "Revisit the decision", text: "Use the next conversation to review what your child learned." },
      ],
    },
    who: {
      title: "Who it’s for",
      text: "Families looking for a way to introduce children to digital money and use pocket money to teach saving habits.",
    },
    questions: {
      title: demoQuestionsTitle,
      items: [
        { title: "Does it move or hold money?", text: "Ask the team to explain whether balances are simulated or funded and what payment features, if any, are available." },
        { title: "How do adults participate?", text: "Ask to see what a parent or guardian can view and manage." },
        { title: "Who can use it?", text: "Confirm age eligibility, availability and signup requirements with the product team." },
      ],
    },
    cta: {
      title: "Explore a family money scenario",
      text: "Bring a pocket-money question and ask how Kiddy Wallet would support that conversation.",
      label: "Request a demo",
    },
  },
];

// slug se product nikalne ke liye
export const getProduct = (slug) => products.find((p) => p.slug === slug);

// Demo button ka link: /contact?interest=demo&product=<slug>
export const demoLink = (slug) => `/contact?interest=demo&product=${slug}`;
