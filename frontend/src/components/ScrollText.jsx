import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{children}</motion.span>;
}

export default function ScrollText({ title, text }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <section ref={ref} className="section">
      {title && <h2 className="eyebrow">{title}</h2>}
      <p className="mt-6 max-w-5xl text-[clamp(1.5rem,1rem+2.4vw,3rem)] font-semibold leading-[1.2] tracking-tight text-navy">
        {words.map((w, i) =>
          reduce ? (
            <span key={i} className="mr-[0.25em] inline-block">{w}</span>
          ) : (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
          )
        )}
      </p>
    </section>
  );
}
