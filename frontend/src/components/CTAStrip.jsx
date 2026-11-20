import Button from "./Button";
import Reveal from "./Reveal";

// Page ke neeche ka coloured call-to-action block.
//   <CTAStrip title="..." text="..." action={{ label: "Discuss your project", to: "/contact" }} />
export default function CTAStrip({ title, text, action }) {
  return (
    <div className="container-x pt-4">
      <Reveal>
        <div className="cta-band">
          <h2 className="h2 max-w-3xl">{title}</h2>
          {text && <p className="mt-3 max-w-3xl text-lead text-body">{text}</p>}
          {action && (
            <Button to={action.to} href={action.href} className="mt-6">
              {action.label}
            </Button>
          )}
        </div>
      </Reveal>
    </div>
  );
}
