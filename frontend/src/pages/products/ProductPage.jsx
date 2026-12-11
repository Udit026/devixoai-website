import Page from "../../components/Page";
import PageHero from "../../components/PageHero";
import Section from "../../components/Section";
import CardGrid from "../../components/CardGrid";
import Card from "../../components/Card";
import CTAStrip from "../../components/CTAStrip";
import { demoLink } from "../../data/products";

// ============ PRODUCT PAGE TEMPLATE ============
// Saare product pages (ClicknShare, Net2school, School Management) isi ek layout se bante hain.
// Content `src/data/products.js` mein hai — yahan sirf layout hai.
// Layout badalna ho to yahan badlo, teeno pages mein change ho jayega.

export default function ProductPage({ product: p }) {
  const demo = demoLink(p.slug);
  return (
    <Page title={p.seoTitle} description={p.metaDescription} theme={p.theme}>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        text={p.text}
        actions={[
          { label: "Request a demo", to: demo },
          // Live website / app link (products.js mein externalUrl ho tabhi dikhta hai) — naye tab mein khulta hai
          ...(p.externalUrl ? [{ label: `${p.externalLabel || `Visit ${p.name}`} ↗`, href: p.externalUrl, variant: "outline" }] : []),
          { label: "View all products", to: "/products", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: p.art.tiles, labels: p.art.labels, caption: p.art.caption }}
      />

      <Section title={p.intro.title} text={p.intro.text} />

      <Section title={p.features.title}>
        <CardGrid cols={p.features.cols}>
          {p.features.items.map((i) => (
            <Card key={i.title} title={i.title} text={i.text} />
          ))}
        </CardGrid>
      </Section>

      <Section title={p.workflow.title}>
        <CardGrid cols={p.workflow.cols}>
          {p.workflow.items.map((i, n) => (
            <Card key={i.title} num={`0${n + 1}`} title={i.title} text={i.text} />
          ))}
        </CardGrid>
      </Section>

      <Section title={p.who.title} text={p.who.text} />

      <Section title={p.questions.title}>
        <CardGrid cols={3}>
          {p.questions.items.map((i) => (
            <Card key={i.title} title={i.title} text={i.text} />
          ))}
        </CardGrid>
      </Section>

      <CTAStrip title={p.cta.title} text={p.cta.text} action={{ label: p.cta.label, to: demo }} />
    </Page>
  );
}
