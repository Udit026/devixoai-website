import Button from "./Button";
import Reveal from "./Reveal";

// Page ke neeche glowing "Ready to move?" jaisa call-to-action.
export default function CTAStrip({ title, text, action }) {
  return (
    <div className="container-x pt-10">
      <Reveal>
        <div className="cta-band">
          <div className="relative z-10">
            <h2 className="h2 mx-auto max-w-3xl">{title}</h2>
            {text && <p className="mx-auto mt-4 max-w-2xl text-lead text-body">{text}</p>}
            {action && (
              <Button to={action.to} href={action.href} className="mt-8">
                {action.label}
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
