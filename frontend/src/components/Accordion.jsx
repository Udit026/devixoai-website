import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiPlus } from "react-icons/hi2";

// items = [{ title, text }]
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-card">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-lg font-semibold text-navy md:px-7"
            >
              {it.title}
              <HiPlus className={`shrink-0 text-xl text-brand transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-5 pb-6 text-[15px] leading-relaxed text-body md:px-7">{it.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
