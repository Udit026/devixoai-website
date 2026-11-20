import Button from "./Button";
import HeroArt from "./HeroArt";

// Har page ka top block: eyebrow label, bada heading, paragraph, 2 buttons, right side illustration.
//
//   <PageHero
//     eyebrow="About Devixo India"
//     title="Product thinking. Practical engineering."
//     text="..."
//     actions={[{ label: "Explore our products", to: "/products" }, { label: "Discuss your project", to: "/contact", variant: "outline" }]}
//     art={{ variant: "stack", caption: "Discover → Deliver" }}
//   />
export default function PageHero({ eyebrow, title, text, actions = [], art }) {
  return (
    <section className="container-x grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_572px] xl:gap-12">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-[12em] text-hero font-bold lg:max-w-none">{title}</h1>
        <p className="mt-5 max-w-[34rem] text-lead text-body">{text}</p>
        {actions.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {actions.map((a, i) => (
              <Button key={a.label} to={a.to} href={a.href} variant={a.variant || (i === 0 ? "primary" : "outline")}>
                {a.label}
              </Button>
            ))}
          </div>
        )}
      </div>
      {art && <HeroArt {...art} />}
    </section>
  );
}
