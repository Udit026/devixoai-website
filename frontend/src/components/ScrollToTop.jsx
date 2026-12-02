import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HiArrowUp } from "react-icons/hi2";
import { getLenis } from "../lib/lenis";

// 1) Page badalne par apne aap upar scroll karta hai.
// 2) Neeche pahunchne par "back to top" button dikhata hai (offset = bottom se kitne px).
export default function ScrollToTop({ offset = 500 }) {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const l = getLenis();
    if (l) l.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - offset);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [offset, pathname]);

  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => { const l = getLenis(); if (l) l.scrollTo(0, { duration: 1.6 }); else window.scrollTo({ top: 0, behavior: "smooth" }); }}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lg text-black shadow-window hover:bg-brand-dark sm:right-8"
    >
      <HiArrowUp />
    </button>
  );
}
