import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CTAStrip from "../components/CTAStrip";

// ============ INDUSTRIES PAGE ============
// Do audience sections (Kiddy Wallet wala section commented out) + "different problem" section. Sab text-only sections hain.

const blocks = [
  { title: "School management", text: "Our web-based School Management software runs the whole school in one place: admissions, attendance, fees, exams, report cards and parent communication." },
  { title: "School events", text: "For school events, Net2School combines live streaming, a video archive and AI photo search." },
  { title: "Wedding and corporate event photography", text: "ClicknShare is AI face search for event photography. Upload once, and guests find their own photos in seconds." },
  // { title: "School payments for students and parents", text: "Kiddy Wallet is a digital wallet for school students. Parents add money and set limits, and students pay by QR code at the canteen or vendor counter." }, // Kiddy Wallet commented out
  { title: "Working on a different business problem?", text: "Tell us about the users, workflow and existing systems. A discovery conversation can establish whether custom software or automation fits the work." },
];

export default function Industries() {
  return (
    <Page
      theme="violet"
      title="Software for Schools & Families — Devixo India"
      // description (purana): "Explore Devixo India’s products for school events, event photography and a school student wallet, plus custom software discovery."
      description="Explore Devixo India’s products for school management, school events and event photography, plus custom software discovery."
    >
      <PageHero
        eyebrow="Industries & audiences"
        title="Software for schools, events and families."
        // text (purana): "...finding event photos with AI face search and letting students pay at school with a parent-funded wallet."
        text="Explore the needs behind our products, from running a whole school online to streaming a school event and finding event photos with AI face search."
        actions={[
          { label: "Explore our products", to: "/products" },
          { label: "Discuss a different use case", to: "/contact", variant: "outline" },
        ]}
        art={{ variant: "stack", caption: "Schools, events & families" }}
      />

      {blocks.map((b) => (
        <Section key={b.title} title={b.title} text={b.text} />
      ))}

      <CTAStrip
        title="Find the right starting point"
        text="Tell us who you serve and what you need the software to help them do."
        action={{ label: "Discuss your use case", to: "/contact" }}
      />
    </Page>
  );
}
