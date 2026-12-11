import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import ProductCard from "../components/ProductCard";
import CTAStrip from "../components/CTAStrip";
import { products } from "../data/products";

// ============ PRODUCTS PAGE ============
// Product cards src/data/products.js se aate hain. (Ab 3 products — School Management naya, Kiddy Wallet commented out)

export default function Products() {
  return (
    <Page
      title="Software Products for Schools, Events & Families — Devixo India"
      // description (Kiddy Wallet wala purana): "Explore ClicknShare for AI face search on event photos, Net2School for school event streaming and photo search and Kiddy Wallet for school student payments."
      description="Explore ClicknShare for AI face search on event photos, Net2School for school event streaming and photo search, and our web-based School Management software to run the whole school in one place."
    >
      <PageHero
        eyebrow="Devixo India products"
        title="Three products for everyday needs."
        // text (purana): "Explore software for event photo search, school event streaming and school student payments."
        text="Explore software for event photo search, school event streaming and complete school management."
        actions={[
          { label: "Explore the products", to: "#products" },
          { label: "Ask about a product", to: "/contact?interest=demo", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: "bars", labels: ["ClicknShare", "Net2School", "School Management"/* , "Kiddy Wallet" */], caption: "Products · Illustrative" }}
      />

      <Section id="products" title="Find the product that fits">
        <CardGrid cols={products.length === 2 ? 2 : 3}> {/* 2 products -> 2 barabar columns (poori width), 3 ya zyada -> 3 columns */}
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
