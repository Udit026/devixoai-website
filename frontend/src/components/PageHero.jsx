import { motion, useReducedMotion } from "framer-motion";
import Button from "./Button";
import HeroArt from "./HeroArt";

// Inner pages ka top block (glow + grid background, animated entrance).
export default function PageHero({ eyebrow, title, text, actions = [], art }) {
  const reduce = useReducedMotion();
  const fade = (d) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } };
  return (
    <section className="relative isolate overflow-hidden">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-glow -z-10" aria-hidden="true" />
      <div className="container-x grid items-center gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_572px] xl:gap-12">
        <div>
          {eyebrow && <motion.p {...fade(0)} className="eyebrow">{eyebrow}</motion.p>}
          <motion.h1 {...fade(0.1)} className="mt-4 max-w-[12em] text-hero font-bold lg:max-w-none">{title}</motion.h1>
          <motion.p {...fade(0.2)} className="mt-5 max-w-[34rem] text-lead text-body">{text}</motion.p>
          {actions.length > 0 && (
            <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap gap-3">
              {actions.map((a, i) => (
                <Button key={a.label} to={a.to} href={a.href} variant={a.variant || (i === 0 ? "primary" : "outline")}>
                  {a.label}
                </Button>
              ))}
            </motion.div>
          )}
        </div>
        {art && <motion.div {...fade(0.35)}><HeroArt {...art} /></motion.div>}
      </div>
    </section>
  );
}
