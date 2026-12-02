import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import Logo from "./Logo";
import Button from "./Button";
import { navLinks, navCta } from "../data/site";

// Links aur button ka text: src/data/site.js se badlo.
const linkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-md px-1 py-1 text-[13px] font-semibold xl:text-sm transition-colors ${
    isActive ? "text-brand" : "text-navy/80 hover:text-brand"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      {/* Floating pill navbar */}
      <div
        className={`mx-auto flex h-14 max-w-[1180px] items-center gap-6 rounded-full border px-5 backdrop-blur-xl transition-all duration-300 xl:gap-8 ${
          scrolled ? "border-white/15 bg-black/70" : "border-line bg-black/30"
        }`}
      >
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((l) => (
            <NavLink key={l.path} to={l.path} className={linkClass}>
              {l.name}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden lg:block">
          <Button to={navCta.path} className="!min-h-[38px] !py-2">{navCta.name}</Button>
        </div>

        <button
          type="button"
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-line text-2xl text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="mx-auto mt-2 max-w-[1180px] rounded-3xl border border-line bg-black/90 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-base font-semibold ${isActive ? "bg-band text-brand" : "text-navy"}`
                }
              >
                {l.name}
              </NavLink>
            ))}
            <Button to={navCta.path} className="mt-2">{navCta.name}</Button>
          </div>
        </nav>
      )}
    </header>
  );
}
