import { Link } from "react-router-dom";
import Logo from "./Logo";
import { site, footerLinks } from "../data/site";

// Footer ke links aur tagline: src/data/site.js se badlo.
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-x py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-body">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-5 gap-y-3 md:max-w-[360px]">
            {footerLinks.map((l) => (
              <Link key={l.path} to={l.path} className="text-sm font-semibold text-navy hover:text-brand">
                {l.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-line pt-5 text-xs text-body">© {site.name}</div>
      </div>
    </footer>
  );
}
