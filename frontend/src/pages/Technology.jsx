import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import Card from "../components/Card";
import CTAStrip from "../components/CTAStrip";
import { HiOutlineCpuChip, HiOutlineComputerDesktop, HiOutlineServerStack, HiOutlineDevicePhoneMobile, HiOutlineCircleStack, HiOutlineCloud, HiOutlineArrowsRightLeft } from "react-icons/hi2";

// ============ TECHNOLOGY PAGE ============
// Note: tools/vendors ke naam aur logos tab hi jodo jab company stack confirm kar de.

const choices = [
  { title: "AI & machine learning", text: "Define the task, assess the quality of the available data and test outputs with representative examples.", icon: HiOutlineCpuChip },
  { title: "Frontend development", text: "Design accessible, responsive interfaces and budget for loading and interaction performance.", icon: HiOutlineComputerDesktop },
  { title: "Backend development", text: "Design service boundaries, access controls and interfaces around business rules.", icon: HiOutlineServerStack },
  { title: "Mobile technologies", text: "Choose an approach around device access, offline needs and how people use the application.", icon: HiOutlineDevicePhoneMobile },
  { title: "Databases", text: "Model the data, define access and plan migration, backups and recovery.", icon: HiOutlineCircleStack },
  { title: "Cloud & DevOps", text: "Plan deployment, monitoring, incident response and ownership before launch.", icon: HiOutlineCloud },
  { title: "Automation & integration", text: "Define triggers, handoffs, retries and how people recover when an integration fails.", icon: HiOutlineArrowsRightLeft },
];

export default function Technology() {
  return (
    <Page
      title="Technology & Engineering Approach — Devixo India"
      description="Explore Devixo India’s approach to AI evaluation, application development, data, cloud delivery, automation and system integration."
    >
      <PageHero
        eyebrow="Technology & innovation"
        title="Choose technology around the work."
        text="Start with user needs, existing systems and what your team will need to operate after release."
        actions={[
          { label: "Discuss your architecture", to: "/contact?interest=consulting" },
          { label: "Explore software development", to: "/software-development", variant: "outline" },
        ]}
        art={{ variant: "stack", caption: "Engineering disciplines" }}
      />

      <Section title="How we make technical choices">
        <CardGrid cols={3}>
          {choices.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="Innovation starts with a testable question"
        text="Before expanding a new approach, test it against a representative task, document risks and define where the team should review or override the result."
      />

      <CTAStrip
        title="Review the decisions that shape your build"
        text="Bring your current tools, technical constraints and the operating model you want to support."
        action={{ label: "Discuss your architecture", to: "/contact?interest=consulting" }}
      />
    </Page>
  );
}
