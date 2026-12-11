// ============ PRODUCTS DATA ============
// Teeno products (ClicknShare, Net2School, School Management) ka poora content yahin hai. Home, Products, Industries aur
// dono product pages (pages/products/*.jsx) yahin se data lete hain.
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
    // ---- Live website (product page + card par "Visit" button). Hatana ho to ye line delete karo ----
    externalUrl: "https://clicknshare.ai",
    // ---- Card text (Home page) ----
    shortDesc: "AI face search for wedding and corporate event photos.",
    // ---- Card text (Products page) ----
    listDesc:
      "For wedding and corporate event photography. Upload once, and guests find their own photos in seconds with AI face search.",
    // ---- SEO ----
    seoTitle: "ClicknShare — AI Face Search for Event Photos",
    metaDescription:
      "ClicknShare — AI face search for wedding and corporate event photography. Upload once, guests find their own photos in seconds.",
    // ---- Hero ----
    eyebrow: "Event photography",
    title: "Upload once. Guests find their own photos.",
    text: "ClicknShare is AI face search for wedding and corporate event photography. Guests find their own photos in seconds.",
    art: { tiles: "photos", labels: ["Event gallery", "Face search", "Guest photos"], caption: "Event photo concept · Illustrative" },
    // ---- Sections ----
    intro: {
      title: "From a full event gallery to each guest’s own photos",
      text: "A wedding or corporate event can produce a large gallery. With ClicknShare, the photos are uploaded once and guests use AI face search to find the photos they appear in.",
    },
    features: {
      title: "What ClicknShare is designed for",
      cols: 3,
      items: [
        { title: "Wedding and corporate events", text: "Built for wedding and corporate event photography." },
        { title: "AI face search", text: "Guests search by face to find the photos they appear in." },
        { title: "Upload once", text: "Upload the event photos once for guests to search." },
      ],
    },
    workflow: {
      title: "How the workflow fits together",
      cols: 3,
      items: [
        { title: "Upload the photos", text: "Upload the event photos once." },
        { title: "AI face search", text: "Guests use face search across the event photos." },
        { title: "Guests find their photos", text: "Guests find their own photos in seconds." },
      ],
    },
    who: {
      title: "Who it’s for",
      text: "ClicknShare is designed for wedding and corporate event photography, and for the guests who want to find their own photos.",
    },
    questions: {
      title: demoQuestionsTitle,
      items: [
        { title: "How does face search work?", text: "AI face search helps guests find their photos. Ask to see how the product handles an uncertain match." },
        { title: "What does a photographer need before using it?", text: "Ask the product team to walk through setup, consent, access, retention and deletion for your use case." },
        { title: "Who can access the photos?", text: "Ask to see the access rules and delivery process for guests and event organisers." },
      ],
    },
    cta: {
      title: "See the event photo workflow",
      text: "Bring an event example and ask for a walkthrough of face search and guest photo delivery.",
      label: "Request a demo",
    },
  },

  {
    slug: "net2school",
    name: "Net2School",
    letter: "N",
    theme: "net2school",
    path: "/products/net2school",
    // ---- Live website (product page + card par "Visit" button). Hatana ho to ye line delete karo ----
    externalUrl: "https://net2school.in",
    shortDesc: "Live streaming, video archive and AI photo search for school events.",
    listDesc:
      "For school events. Live streaming, a video archive and AI photo search, so every event and every moment stays connected.",
    seoTitle: "Net2School — Every School Event, Every Moment, Connected",
    metaDescription:
      "Net2School: live streaming, video archive and AI photo search for school events.",
    eyebrow: "School events",
    title: "Every school event, every moment, connected.",
    text: "Net2School brings live streaming, a video archive and AI photo search together for school events.",
    art: { tiles: "circles", labels: ["Live stream", "Video archive", "Photo search"], caption: "School event concept · Illustrative" },
    intro: {
      title: "From the live event to the archive",
      text: "A school event is watched live, remembered afterwards and shared through its photos. Net2School is designed to bring live streaming, the video archive and AI photo search into one product.",
    },
    features: {
      title: "Three ways to keep school events connected",
      cols: 3,
      items: [
        { title: "Live streaming", text: "Stream school events live." },
        { title: "Video archive", text: "Keep event videos in an archive." },
        { title: "AI photo search", text: "Find event photos with AI photo search." },
      ],
    },
    workflow: {
      title: "How an event moves through Net2School",
      cols: 3,
      items: [
        { title: "Stream the event", text: "Share the school event live." },
        { title: "Keep the archive", text: "Event videos are kept in the video archive." },
        { title: "Search the photos", text: "Use AI photo search to find photos from the event." },
      ],
    },
    who: {
      title: "Who it’s for",
      text: "Schools that run events and want to stream them, keep a video archive and make event photos easier to find.",
    },
    questions: {
      title: demoQuestionsTitle,
      items: [
        { title: "Can we start with live streaming?", text: "Ask the team which functions can be introduced first for your events." },
        { title: "How does AI photo search work?", text: "Ask to see how photos are found and how the product handles an uncertain match." },
        { title: "Who can access the archive and photos?", text: "Ask to see the access rules, retention and deletion process for your school." },
      ],
    },
    cta: {
      title: "Walk through a school event",
      text: "Bring an event example and ask to see live streaming, the video archive and photo search end to end.",
      label: "Request a demo",
    },
  },

  // ===== SCHOOL MANAGEMENT (NAYA PRODUCT) =====
  // Note: neeche ke modules general school ERP ke hisaab se likhe hain. Apne software mein jo module
  // nahi hai use `features.items` se hata do, aur jo extra hai use jod do.
  {
    slug: "school-management",
    name: "School Management",
    letter: "S",
    theme: "schoolmanagement",
    path: "/products/school-management",
    // ---- Live website link. Link milte hi neeche ki line se // hata ke apna URL daalo ----
    //   externalUrl: "https://your-school-website-link.com",
    //   externalLabel: "Open the platform",   (optional — button ka text)
    shortDesc: "Web-based software to run the whole school: admissions, attendance, fees, exams and parent communication.",
    listDesc:
      "Complete web-based school management software. Admissions, student records, attendance, fees, exams, timetables and parent communication in one place for admins, teachers, parents and students.",
    seoTitle: "School Management Software — Run Your Whole School Online",
    metaDescription:
      "Devixo India’s web-based school management software brings admissions, attendance, fees, exams, report cards, timetables and parent communication into one system for schools.",
    eyebrow: "School management",
    title: "Run the whole school from one platform.",
    text: "Our web-based school management software brings admissions, attendance, fees, exams and parent communication together, so admins, teachers, parents and students all work from the same system.",
    art: { tiles: "bars", labels: ["Attendance", "Fees", "Report cards"], caption: "School management concept · Illustrative" },
    intro: {
      title: "From admission to report card, in one system",
      text: "Schools often manage students, fees, attendance and exams across registers, spreadsheets and separate tools. Our web-based school management software keeps everything in one place, accessible from any browser, so the office, teachers and parents see the same up-to-date information.",
    },
    features: {
      title: "Everything a school needs, module by module",
      cols: 3,
      items: [
        { title: "Admissions & student records", text: "Register new admissions and keep every student’s profile, documents and history in one place." },
        { title: "Attendance", text: "Teachers mark daily attendance and parents can be informed when a student is absent." },
        { title: "Fees & payments", text: "Set fee structures, collect fees, issue receipts and track dues class by class." },
        { title: "Exams & report cards", text: "Enter marks, calculate results and generate report cards for every class." },
        { title: "Timetable & classes", text: "Manage classes, sections, subjects and teacher timetables." },
        { title: "Homework & notices", text: "Share homework, circulars and announcements with students and parents." },
        { title: "Parent, teacher & student logins", text: "Each role gets its own login to see what matters to them, from attendance to fees and results." },
        { title: "Staff management", text: "Keep staff records and organise teachers, roles and responsibilities." },
        { title: "Reports & dashboard", text: "See attendance, fee collection and academic reports at a glance for better decisions." },
      ],
    },
    workflow: {
      title: "How a school runs on it",
      cols: 3,
      items: [
        { title: "Set up the school", text: "Add classes, sections, subjects, staff and students once." },
        { title: "Run daily work", text: "Teachers mark attendance and share homework, and the office collects fees and manages records." },
        { title: "Keep everyone informed", text: "Parents and students see attendance, fees, notices and results through their own login." },
      ],
    },
    who: {
      title: "Who it’s for",
      text: "Schools of any size that want to move from registers and spreadsheets to one connected system, and the principals, office staff, teachers, parents and students who use it every day.",
    },
    questions: {
      title: demoQuestionsTitle,
      items: [
        { title: "Which modules can we start with?", text: "Ask which modules can be switched on first, such as attendance and fees, and how the rest can be added later." },
        { title: "How do we move our existing data?", text: "Ask how current student, staff and fee records can be imported into the software." },
        { title: "Who can see what?", text: "Ask to see the access rules for admins, teachers, parents and students, and how data is kept secure." },
      ],
    },
    cta: {
      title: "See a school day on the platform",
      text: "Ask for a walkthrough from admission and attendance to fee collection and report cards.",
      label: "Request a demo",
    },
  },

  // ===== KIDDY WALLET (COMMENTED OUT) — wapas dikhana ho to neeche ki saari "//" lines se // hata do =====
  // {
  //   slug: "kiddy-wallet",
  //   name: "Kiddy Wallet",
  //   letter: "K",
  //   theme: "kiddywallet",
  //   path: "/products/kiddy-wallet",
  //   // Kiddy Wallet ka abhi koi public link nahi hai. App publish hone par yahan Play Store / App Store ka link daalo:
  //   //   externalUrl: "https://play.google.com/store/apps/details?id=...",
  //   //   externalLabel: "Get the app",   (optional — button ka text; na do to "Visit Kiddy Wallet" dikhega)
  //   shortDesc: "A digital school wallet. Parents add money, students pay by QR code.",
  //   listDesc:
  //     "For parents and school students. Parents add money and set spending limits, and students scan a QR code at the school canteen or vendor counter to pay.",
  //   seoTitle: "Kiddy Wallet — Digital Wallet for School Students",
  //   metaDescription:
  //     "Kiddy Wallet is a digital wallet app for school students. Parents add money and set limits, and students pay by QR code at the canteen or vendor counter.",
  //   eyebrow: "Digital school wallet",
  //   title: "A school wallet parents control and students can use.",
  //   text: "Kiddy Wallet is a digital wallet app for school students. Parents add money and set spending limits, and students scan a QR code to pay at the school canteen or vendor counter.",
  //   art: { tiles: "circles", labels: ["Parent top-up", "QR payment", "School essentials"], caption: "School wallet concept · Illustrative" },
  //   intro: {
  //     title: "School spending, planned by parents and simple for students",
  //     text: "Students often need to pay for food, stationery and uniforms during the school day. Kiddy Wallet lets parents add money to their child’s wallet and decide how much can be spent, while students pay with a quick QR code scan.",
  //   },
  //   features: {
  //     title: "What Kiddy Wallet offers",
  //     cols: 2,
  //     items: [
  //       { title: "Parent-funded wallet", text: "Parents add money to their child’s wallet whenever it is needed." },
  //       { title: "Spending limits and allocation", text: "Parents set spending limits or allocate funds, so students spend within the amount provided." },
  //       { title: "QR code payments", text: "Students scan a QR code at the school canteen or vendor counter to pay from their wallet balance." },
  //       { title: "Everyday school essentials", text: "Use the wallet for food, stationery, school uniforms and other school essentials." },
  //     ],
  //   },
  //   workflow: {
  //     title: "How a purchase works",
  //     cols: 3,
  //     items: [
  //       { title: "Parent adds money", text: "A parent adds money to the wallet and sets a spending limit or allocates funds." },
  //       { title: "Student scans the QR code", text: "At the canteen or vendor counter, the student scans the QR code to pay." },
  //       { title: "Paid from the balance", text: "The purchase is made from the wallet balance, within the amount allocated by the parent." },
  //     ],
  //   },
  //   who: {
  //     title: "Who it’s for",
  //     text: "Parents who want to fund and guide their child’s school spending, and students who want a simple, cash-free way to pay for food, stationery, uniforms and other school essentials.",
  //   },
  //   questions: {
  //     title: demoQuestionsTitle,
  //     items: [
  //       { title: "How do parents manage the wallet?", text: "Ask to see how a parent adds money, sets spending limits and allocates funds." },
  //       { title: "How do payments work at the counter?", text: "Ask to see a student scanning a QR code at a canteen or vendor counter." },
  //       { title: "What can students buy?", text: "Ask which items and vendors can be supported at your school, such as food, stationery and uniforms." },
  //     ],
  //   },
  //   cta: {
  //     title: "See Kiddy Wallet in a school day",
  //     text: "Ask for a walkthrough from a parent adding money to a student paying at the canteen.",
  //     label: "Request a demo",
  //   },
  // },
];

// slug se product nikalne ke liye
export const getProduct = (slug) => products.find((p) => p.slug === slug);

// Demo button ka link: /contact?interest=demo&product=<slug>
export const demoLink = (slug) => `/contact?interest=demo&product=${slug}`;
