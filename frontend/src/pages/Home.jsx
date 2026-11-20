import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import Card from "../components/Card";
import ProductCard from "../components/ProductCard";
import CTAStrip from "../components/CTAStrip";
import { Link } from "react-router-dom";
import { HiArrowUpRight, HiOutlineSparkles, HiOutlineCodeBracket, HiOutlineLightBulb } from "react-icons/hi2";
import { products } from "../data/products";

// ============ HOME PAGE ============
// Text badalna ho to neeche ke arrays / JSX mein badlo.

const capabilities = [
  { title: "AI & automation", text: "Explore agents, document processing and workflow integrations for repetitive work.", icon: HiOutlineSparkles, to: "/ai-automation" },
  { title: "Software development", text: "Build a custom web or mobile application, launch a SaaS product or connect enterprise systems.", icon: HiOutlineCodeBracket, to: "/software-development" },
  { title: "Technology consulting", text: "Define the architecture, integration points and delivery priorities before committing to a build.", icon: HiOutlineLightBulb, to: "/technology" },
];

const process = [
  { title: "Discover", text: "Map the users, workflow and measure of success." },
  { title: "Design", text: "Prototype the experience and clarify the technical approach." },
  { title: "Build", text: "Deliver and test the agreed scope in stages." },
  { title: "Improve", text: "Use feedback and operating data to prioritise changes." },
];

export default function Home() {
  return (
    <Page
      title="AI Automation & Software Development — Devixo India"
      description="Explore Devixo India’s software products, AI automation and custom development services for organisations building better digital operations."
    >
      <PageHero
        eyebrow="Software products & engineering"
        title="Build better software. Make work flow."
        text="Devixo India builds software products and develops AI automation and custom applications for businesses that want simpler, more connected operations."
        actions={[
          { label: "Explore our solutions", to: "/ai-automation" },
          { label: "Discuss your project", to: "/contact", variant: "outline" },
        ]}
        art={{ variant: "stack", caption: "AI & software" }}
      />

      <Section
        title="Together, products and engineering"
        text="Devixo India develops its own software products and works with businesses on custom technology. Explore a product for a specific need, or bring us a process or application you need to build around your team."
      />

      <Section title="Explore our products">
        <CardGrid cols={3}>
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} desc="short" />
          ))}
        </CardGrid>
      </Section>

      <Section title="What we can build together">
        <CardGrid cols={3}>
          {capabilities.map((c) => (
            <Card key={c.title} title={c.title} text={c.text} icon={c.icon}>
              <Link to={c.to} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                Learn more <HiArrowUpRight aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </CardGrid>
      </Section>

      <Section
        title="Where these products fit"
        text="Schools and education teams can explore administration and event media. Families can explore tools for talking about pocket money and saving. Businesses with a different need can bring a custom software or automation brief."
      />

      <Section title="A delivery process you can follow">
        <CardGrid cols={2}>
          {process.map((s, i) => (
            <Card key={s.title} num={`0${i + 1}`} title={s.title} text={s.text} />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="Choose technology around the work"
        text="Explore the roles of application architecture, data, cloud delivery and integrations. We select the stack around the systems the software needs to work with and the team that will support it."
      />

      <Section
        title="Why work with Devixo India"
        text="Building products informs how we approach custom work. We think about the entire lifecycle, from the first user action to the operating decisions that come after launch."
      />

      <Section
        title="Our vision and mission"
        text="Our vision is for business software to make everyday work easier to understand and manage. Our mission is to build products and custom systems around the people who use them."
      />

      <CTAStrip
        title="Tell us what you want to build"
        text="Bring a product idea, a workflow that needs attention or an application you want to improve."
        action={{ label: "Discuss your project", to: "/contact" }}
      />
    </Page>
  );
}
