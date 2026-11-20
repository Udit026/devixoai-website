import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import Logo from "./Logo";
import Button from "./Button";
import { navLinks, navCta } from "../data/site";

// Links aur button ka text: src/data/site.js se badlo.
const linkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-md px-1 py-1 text-[13px] font-semibold xl:text-sm transition-colors ${
    isActive ? "text-brand" : "text-navy/85 hover:text-brand"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Page badalne par mobile menu band
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <div className="container-x flex h-[72px] items-center gap-6 lg:h-20 xl:gap-8">
        <Logo />

        {/* Desktop menu */}
        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((l) => (
            <NavLink key={l.path} to={l.path} className={linkClass}>
              {l.name}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden lg:block">
          <Button to={navCta.path}>{navCta.name}</Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-lg border border-line text-2xl text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-semibold ${isActive ? "bg-band text-brand" : "text-navy"}`
                }
              >
                {l.name}
              </NavLink>
            ))}
            <Button to={navCta.path} className="mt-2">
              {navCta.name}
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
