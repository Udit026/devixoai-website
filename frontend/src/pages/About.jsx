import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import Card from "../components/Card";
import CTAStrip from "../components/CTAStrip";
import { HiOutlineEye, HiOutlineFlag, HiOutlineMap, HiOutlineCube, HiOutlineCodeBracket, HiOutlineSparkles } from "react-icons/hi2";

// ============ ABOUT PAGE ============

const guides = [
  { title: "Vision", text: "Make business technology easier to use and manage as organisations grow.", icon: HiOutlineEye },
  { title: "Mission", text: "Build products and custom systems that help people complete important work with fewer unnecessary steps.", icon: HiOutlineFlag },
  { title: "Philosophy", text: "Understand the workflow, give users clear control and make each technical choice explainable.", icon: HiOutlineMap },
];

const areas = [
  { title: "Product development", text: "Define the first useful release and build around how users will adopt it.", icon: HiOutlineCube },
  { title: "Software engineering", text: "Design web, mobile and enterprise applications and connect them to existing tools.", icon: HiOutlineCodeBracket },
  { title: "AI and automation", text: "Identify repeatable tasks, set approval rules and evaluate performance before expanding scope.", icon: HiOutlineSparkles },
];

export default function About() {
  return (
    <Page
      title="About Devixo India — Products, AI & Engineering"
      description="Learn how Devixo India brings product thinking, software development and AI automation together to solve practical business problems."
    >
      <PageHero
        eyebrow="About Devixo India"
        title="Product thinking. Practical engineering."
        text="We build software products and work with organisations to design applications and automate processes around the people who use them."
        actions={[
          { label: "Explore our products", to: "/products" },
          { label: "Discuss your project", to: "/contact", variant: "outline" },
        ]}
        art={{ variant: "stack", caption: "Discover → Deliver" }}
      />

      <Section
        title="Our story"
        text="Devixo India brings two kinds of work together. We develop products for recurring needs and build custom software around the way each organisation works. Both start with the same question. What should become easier for the people doing the work?"
      />

      <Section title="What guides our work">
        <CardGrid cols={3}>
          {guides.map((g) => (
            <Card key={g.title} {...g} />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="How we approach technology"
        text="We start with the systems and constraints a team already has. We map users, data and handoffs, then select an architecture that fits the job and can be supported as the software evolves."
      />

      <Section title="Where we work">
        <CardGrid cols={3}>
          {areas.map((a) => (
            <Card key={a.title} {...a} />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="How we test new ideas"
        text="We start with a representative workflow, agree what would count as an improvement and review the results with the people who will use the system."
      />

      <CTAStrip
        title="Bring us a problem worth solving"
        text="Tell us who the software is for and what they need to do more easily."
        action={{ label: "Discuss your project", to: "/contact" }}
      />
    </Page>
  );
}
