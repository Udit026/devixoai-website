import { motion, useReducedMotion } from "framer-motion";
import Button from "./Button";

// "Make Your Website Move" jaisa hero: word-by-word blur reveal,
// last word mein chalta hua pill-toggle "o", grid lines, glow + ghoomta ring.
function PillO() {
  return (
    <span className="relative mx-[0.03em] inline-block h-[0.6em] w-[1.1em] rounded-full border-[0.07em] border-current align-baseline">
      <motion.span
        className="absolute top-1/2 h-[0.3em] w-[0.3em] -translate-y-1/2 rounded-full bg-current"
        animate={{ left: ["8%", "50%", "8%"] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
      />
    </span>
  );
}

function LastWord({ text }) {
  const i = text.toLowerCase().indexOf("o");
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <PillO />
      {text.slice(i + 1)}
    </>
  );
}

const wrap = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const word = {
  hidden: { opacity: 0, y: 30, filter: "blur(12px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function AnimatedHero({ eyebrow, title, text, actions = [] }) {
  const reduce = useReducedMotion();
  const words = title.split(" ");
  return (
    <section className="relative isolate flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-ring -z-10" aria-hidden="true" />
      <div className="hero-glow -z-10" aria-hidden="true" />

      <div className="container-x py-20 text-center">
        {eyebrow && (
          <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="eyebrow">
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          variants={wrap}
          initial={reduce ? "show" : "hidden"}
          animate="show"
          className="mx-auto mt-6 max-w-[14em] text-hero font-bold"
        >
          {words.map((w, i) => (
            <motion.span key={i} variants={word} className={`mr-[0.25em] inline-block ${i === words.length - 1 ? "text-brand" : ""}`}>
              {i === words.length - 1 ? <LastWord text={w} /> : w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mx-auto mt-6 max-w-2xl text-lead text-body"
        >
          {text}
        </motion.p>

        {actions.length > 0 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            {actions.map((a, i) => (
              <Button key={a.label} to={a.to} href={a.href} variant={a.variant || (i === 0 ? "primary" : "outline")}>
                {a.label}
              </Button>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
