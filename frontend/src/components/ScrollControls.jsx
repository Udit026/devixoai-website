import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { HiPlay, HiPause } from "react-icons/hi2";
import { setLenis } from "../lib/lenis";

// 1) Smooth (inertia) scrolling — mouse wheel / touch / keyboard sab se normal tarah scroll hota hai, bas buttery smooth.
// 2) Neeche-left "Auto scroll" button — dabao to page apne aap dheere-dheere scroll hota hai.
//    Jaise hi aap wheel / touch / keyboard use karoge, auto-scroll ruk jata hai aur aap manual control le lete ho.
//    Speed badalni ho: AUTO_SPEED (pixels per second).
const AUTO_SPEED = 90;

export default function ScrollControls() {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const lenisRef = useRef(null);
  const playingRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const stop = () => {
    playingRef.current = false;
    setPlaying(false);
  };

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true, anchors: true });
    lenisRef.current = lenis;
    setLenis(lenis);

    let raf, last = performance.now();
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (playingRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (lenis.scroll >= max - 2) stop();
        else lenis.scrollTo(Math.min(max, lenis.scroll + AUTO_SPEED * dt), { immediate: true });
      }
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // user khud scroll kare to auto-scroll band
    const events = ["wheel", "touchstart", "keydown"];
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));

    return () => {
      cancelAnimationFrame(raf);
      events.forEach((e) => window.removeEventListener(e, stop));
      lenis.destroy();
      setLenis(null);
    };
  }, [reduce]);

  // Page badalne par auto-scroll band
  useEffect(() => { stop(); }, [pathname]);

  if (reduce) return null;
  return (
    <button
      type="button"
      onClick={() => {
        playingRef.current = !playingRef.current;
        setPlaying(playingRef.current);
      }}
      aria-pressed={playing}
      aria-label={playing ? "Pause auto scroll" : "Start auto scroll"}
      className="fixed bottom-6 left-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-line bg-black/70 px-4 text-sm font-semibold text-navy backdrop-blur-xl transition-colors hover:border-brand hover:text-brand sm:left-8"
    >
      {playing ? <HiPause aria-hidden="true" /> : <HiPlay aria-hidden="true" />}
      {playing ? "Pause" : "Auto scroll"}
    </button>
  );
}
