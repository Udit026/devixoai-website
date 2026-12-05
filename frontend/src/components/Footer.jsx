import { Link } from "react-router-dom";
import Logo from "./Logo";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { HiOutlineMapPin } from "react-icons/hi2";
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
            {/* Address — src/data/site.js se badlo */}
            <address className="mt-4 flex max-w-sm items-start gap-2 text-sm not-italic text-body">
              <HiOutlineMapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{site.address}</span>
            </address>
            {/* Social icons — links src/data/site.js se badlo */}
            <div className="mt-5 flex items-center gap-3">
              {site.social.facebook && (
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Devixo India on Facebook (opens in a new tab)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy/80 transition-colors hover:border-brand hover:text-brand">
                  <FaFacebookF aria-hidden="true" />
                </a>
              )}
              {site.social.instagram && (
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Devixo India on Instagram (opens in a new tab)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy/80 transition-colors hover:border-brand hover:text-brand">
                  <FaInstagram aria-hidden="true" />
                </a>
              )}
            </div>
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
