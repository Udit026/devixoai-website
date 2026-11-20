import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CTAStrip from "../components/CTAStrip";

// ============ INDUSTRIES PAGE ============
// Teen audience sections + "different problem" section. Sab text-only sections hain.

const blocks = [
  { title: "Education and school operations", text: "For schools coordinating administration, attendance, academic tracking and communications, Net2school brings these parts of the school day into one platform." },
  { title: "Education events and school media", text: "ClicknShare is designed for schools and families sharing event photos. Explore how AI-assisted photo matching fits into a school event workflow." },
  { title: "Family financial learning", text: "Kiddy Wallet focuses on introducing children and families to digital money management, pocket money and saving habits." },
  { title: "Working on a different business problem?", text: "Tell us about the users, workflow and existing systems. A discovery conversation can establish whether custom software or automation fits the work." },
];

export default function Industries() {
  return (
    <Page
      theme="violet"
      title="Software for Schools & Families — Devixo India"
      description="Explore Devixo India’s products for school administration, education event media and family financial learning, plus custom software discovery."
    >
      <PageHero
        eyebrow="Industries & audiences"
        title="Software for schools and families."
        text="Explore the needs behind our products, from running a school day to sharing event photos and introducing children to pocket money."
        actions={[
          { label: "Explore our products", to: "/products" },
          { label: "Discuss a different use case", to: "/contact", variant: "outline" },
        ]}
        art={{ variant: "stack", caption: "Schools & families" }}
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
