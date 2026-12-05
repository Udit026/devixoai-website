import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import ProductCard from "../components/ProductCard";
import CTAStrip from "../components/CTAStrip";
import { products } from "../data/products";

// ============ PRODUCTS PAGE ============
// Product cards src/data/products.js se aate hain.

export default function Products() {
  return (
    <Page
      title="Software Products for Schools, Events & Families — Devixo India"
      description="Explore ClicknShare for AI face search on event photos, Net2School for school event streaming and photo search and Kiddy Wallet for school student payments."
    >
      <PageHero
        eyebrow="Devixo India products"
        title="Three products for everyday needs."
        text="Explore software for event photo search, school event streaming and school student payments."
        actions={[
          { label: "Explore the products", to: "#products" },
          { label: "Ask about a product", to: "/contact?interest=demo", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: "bars", labels: ["ClicknShare", "Net2School", "Kiddy Wallet"], caption: "Products · Illustrative" }}
      />

      <Section id="products" title="Find the product that fits">
        <CardGrid cols={3}>
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} desc="list" />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="What to bring to a demo"
        text="Think of one task you want to walk through, who needs to take part and what information they should be able to see. Ask the team to show that scenario and explain access, setup and availability."
      />

      <CTAStrip
        title="Talk through your use case"
        text="Share the product you’re interested in and the task you want to see."
        action={{ label: "Ask about a product", to: "/contact?interest=demo" }}
      />
    </Page>
  );
}
