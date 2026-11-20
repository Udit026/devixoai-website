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
      title="Software Products for Schools & Families — Devixo India"
      description="Explore ClicknShare for school event photos, Net2school for school operations and Kiddy Wallet for pocket-money learning."
    >
      <PageHero
        eyebrow="Devixo India products"
        title="Three products for everyday needs."
        text="Explore software for school event photos, school operations and pocket-money learning."
        actions={[
          { label: "Explore the products", to: "#products" },
          { label: "Ask about a product", to: "/contact?interest=demo", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: "bars", labels: ["ClicknShare", "Net2school", "Kiddy Wallet"], caption: "Products · Illustrative" }}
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
