import { motion, useReducedMotion } from "framer-motion";

// Scroll karne par halka fade-in. "Reduce motion" setting wale users ke liye band rehta hai.
export default function Reveal({ children, delay = 0, className = "", y = 16 }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
