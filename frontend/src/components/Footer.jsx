import { Link } from "react-router-dom";
import Logo from "./Logo";
import { site, footerLinks } from "../data/site";

// Footer ke links aur tagline: src/data/site.js se badlo.
export default function Footer() {
  const half = Math.ceil(footerLinks.length / 2);
  const cols = [footerLinks.slice(0, half), footerLinks.slice(half)];
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-line bg-ink">
      <div className="container-x relative z-10 py-12">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Logo variant="full" />
            <p className="mt-4 max-w-sm text-sm text-body">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-6">
            {cols.map((col, i) => (
              <ul key={i} className="space-y-3">
                {col.map((l) => (
                  <li key={l.path}>
                    <Link to={l.path} className="text-sm font-semibold text-navy/80 transition-colors hover:text-brand">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="mt-10 border-t border-line pt-5 text-xs text-body">© {new Date().getFullYear()} {site.name}</div>
      </div>
      {/* Bada faint wordmark */}
      <div aria-hidden="true" className="pointer-events-none -mb-6 select-none text-center text-[22vw] font-bold leading-none tracking-tighter text-transparent md:-mb-12"
        style={{ backgroundImage: "linear-gradient(to bottom, rgba(245,165,36,.28), transparent 80%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>
        devixo
      </div>
    </footer>
  );
}
