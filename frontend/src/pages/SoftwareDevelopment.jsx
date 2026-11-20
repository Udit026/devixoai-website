import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import Card from "../components/Card";
import CTAStrip from "../components/CTAStrip";
import { HiOutlineBuildingOffice2, HiOutlineRocketLaunch, HiOutlineGlobeAlt, HiOutlineDevicePhoneMobile, HiOutlineLink, HiOutlineCircleStack, HiOutlineCloud, HiOutlineWrenchScrewdriver } from "react-icons/hi2";

// ============ SOFTWARE DEVELOPMENT PAGE ============

const apps = [
  { title: "Custom & enterprise software", text: "Build around operational roles, workflows and reporting needs.", icon: HiOutlineBuildingOffice2 },
  { title: "SaaS product development", text: "Define the first release, account model and operating requirements for your product.", icon: HiOutlineRocketLaunch },
  { title: "Web application development", text: "Design browser-based experiences for customers or internal teams.", icon: HiOutlineGlobeAlt },
  { title: "Mobile application development", text: "Design for the tasks, devices and conditions people work with on mobile.", icon: HiOutlineDevicePhoneMobile },
];

const systems = [
  { title: "APIs & system integration", text: "Define contracts and connect existing tools with explicit error handling.", icon: HiOutlineLink },
  { title: "Database architecture", text: "Model business data around ownership, access and reporting needs.", icon: HiOutlineCircleStack },
  { title: "Cloud solutions", text: "Choose a deployment approach around reliability, operating cost and support needs.", icon: HiOutlineCloud },
  { title: "Maintenance & support", text: "Agree the handover, monitoring, release process and support responsibilities.", icon: HiOutlineWrenchScrewdriver },
];

export default function SoftwareDevelopment() {
  return (
    <Page
      theme="net2school"
      title="Custom Software & SaaS Development — Devixo India"
      description="Plan custom web, mobile, enterprise and SaaS development with Devixo India. Explore APIs, databases, cloud, integrations and ongoing support."
    >
      <PageHero
        eyebrow="Software development"
        title="Build around the way your team works."
        text="Design and develop applications, SaaS products and integrations around your users, systems and delivery priorities."
        actions={[
          { label: "Discuss your project", to: "/contact?interest=software" },
          { label: "See our technology approach", to: "/technology", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: "bars", labels: ["Experience", "Services", "Data layer"], caption: "Application architecture · Illustrative" }}
      />

      <Section title="Applications people can use every day">
        <CardGrid cols={2}>
          {apps.map((a) => (
            <Card key={a.title} {...a} />
          ))}
        </CardGrid>
      </Section>

      <Section title="Connect the systems behind the experience">
        <CardGrid cols={2}>
          {systems.map((s) => (
            <Card key={s.title} {...s} />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="Work from a shared plan"
        text="Discovery defines outcomes and constraints. Prototypes clarify the experience. Delivery stages give your team regular opportunities to review working software. Launch planning covers data migration, support and the first improvements after release."
      />

      <CTAStrip
        title="Take your idea into discovery"
        text="Tell us what you’re building, who it’s for and what it needs to connect to."
        action={{ label: "Discuss your project", to: "/contact?interest=software" }}
      />
    </Page>
  );
}
