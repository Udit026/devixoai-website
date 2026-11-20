import Reveal from "./Reveal";

// Ek content section: upar divider line, h2 heading, phir content.
//   <Section title="Our story"> <p>...</p> </Section>
// Sirf text wale section ke liye `text="..."` prop bhi de sakte ho.
export default function Section({ title, text, children, id }) {
  return (
    <section id={id} className="section">
      <Reveal>
        {title && <h2 className="h2">{title}</h2>}
        {text && <p className="prose-lead mt-4">{text}</p>}
        {children}
      </Reveal>
    </section>
  );
}
