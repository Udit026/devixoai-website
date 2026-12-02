import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, useReducedMotion } from "framer-motion";

// ================== SCROLL SE ROCKET LAUNCH ==================
// Scroll karte hi: STANDBY -> IGNITION -> LIFTOFF -> IN ORBIT
//  - rocket pad par khada hota hai, phir engine jalta hai (flame + hilna)
//  - dhuan dono taraf phailta hai, rocket tez hota hua upar nikal jata hai
//  - peeche taare neeche bhaagte hain (speed ka feel)
//  - steps (Discover / Design / Build / Improve) saath-saath highlight hote hain
// steps = [{ title, text }]

function RocketBody() {
  return (
    <svg viewBox="0 0 200 345" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="rk-hull" x1="0" x2="1">
          <stop offset="0" stopColor="#07162B" />
          <stop offset=".28" stopColor="#164B78" />
          <stop offset=".5" stopColor="#2F86B8" />
          <stop offset=".72" stopColor="#12395E" />
          <stop offset="1" stopColor="#050E1D" />
        </linearGradient>
        <linearGradient id="rk-nose" x1="0" x2="1">
          <stop offset="0" stopColor="#8A2E05" />
          <stop offset=".4" stopColor="#FF9A2E" />
          <stop offset=".6" stopColor="#FFC15C" />
          <stop offset="1" stopColor="#8A2E05" />
        </linearGradient>
        <linearGradient id="rk-fin" x1="0" x2="1">
          <stop offset="0" stopColor="#06101F" />
          <stop offset=".6" stopColor="#14456E" />
          <stop offset="1" stopColor="#0A2442" />
        </linearGradient>
        <radialGradient id="rk-win" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFFBE0" />
          <stop offset=".35" stopColor="#FFC93C" />
          <stop offset=".75" stopColor="#FF7A1A" />
          <stop offset="1" stopColor="#B83A00" />
        </radialGradient>
        <linearGradient id="rk-noz" x1="0" x2="1">
          <stop offset="0" stopColor="#0B0F18" />
          <stop offset=".5" stopColor="#3A4A5E" />
          <stop offset="1" stopColor="#0B0F18" />
        </linearGradient>
        <filter id="rk-bloom" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id="rk-soft"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>

      {/* back fin (centre) + side fins + landing legs */}
      <path d="M92 250 L108 250 L112 340 L88 340 Z" fill="#071426" />
      <path d="M56 232 C34 262 18 300 12 338 L30 346 L58 300 Z" fill="url(#rk-fin)" />
      <path d="M144 232 C166 262 182 300 188 338 L170 346 L142 300 Z" fill="url(#rk-fin)" />
      <path d="M56 232 C34 262 18 300 12 338" fill="none" stroke="#FF9A2E" strokeWidth="1.6" opacity=".7" />
      <path d="M144 232 C166 262 182 300 188 338" fill="none" stroke="#FF9A2E" strokeWidth="1.6" opacity=".7" />

      {/* hull */}
      <path d="M100 14 C152 66 160 170 152 300 L48 300 C40 170 48 66 100 14 Z" fill="url(#rk-hull)" />
      {/* soft rim light left + right (orange bounce light from window / engine) */}
      <path d="M100 14 C60 66 52 170 58 300" fill="none" stroke="#5CC8FF" strokeWidth="2.2" opacity=".35" filter="url(#rk-soft)" />
      <path d="M100 14 C148 66 156 170 150 300" fill="none" stroke="#FF9A2E" strokeWidth="2.2" opacity=".45" filter="url(#rk-soft)" />
      {/* panel seams */}
      <path d="M52 238 H148" stroke="#031022" strokeWidth="2" opacity=".8" />
      <path d="M50 262 H150" stroke="#031022" strokeWidth="2" opacity=".6" />
      <path d="M62 236 H138 V244 H62 Z" fill="#FF8A1F" opacity=".85" />

      {/* nose cone */}
      <path d="M100 14 C124 40 138 70 144 104 L56 104 C62 70 76 40 100 14 Z" fill="url(#rk-nose)" />
      <path d="M100 14 C88 34 74 62 66 92" fill="none" stroke="#FFE2A8" strokeWidth="2.4" opacity=".6" strokeLinecap="round" />
      <path d="M56 104 H144" stroke="#2A0E00" strokeWidth="3" opacity=".7" />

      {/* window — glow bloom + metal ring + core */}
      <circle cx="100" cy="172" r="40" fill="#FF8A1F" opacity=".7" filter="url(#rk-bloom)" />
      <circle cx="100" cy="172" r="36" fill="#05101E" stroke="#4B8DB8" strokeWidth="3" />
      <circle cx="100" cy="172" r="30" fill="none" stroke="#FF9A2E" strokeWidth="2" opacity=".9" />
      <circle cx="100" cy="172" r="26" fill="url(#rk-win)" />
      <ellipse cx="91" cy="162" rx="9" ry="5.5" fill="#fff" opacity=".55" transform="rotate(-30 91 162)" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <circle key={a} cx={100 + 36 * Math.cos((a * Math.PI) / 180)} cy={172 + 36 * Math.sin((a * Math.PI) / 180)} r="1.8" fill="#9CC8E6" />
      ))}

      {/* engine nozzle */}
      <path d="M68 300 L132 300 L146 338 L54 338 Z" fill="url(#rk-noz)" />
      <ellipse cx="100" cy="338" rx="46" ry="6" fill="#FF8A1F" opacity=".8" />
    </svg>
  );
}

function Flame() {
  return (
    <svg viewBox="0 0 120 320" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="fl-out" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset=".3" stopColor="#FF9A1F" />
          <stop offset=".75" stopColor="#E0480A" stopOpacity=".6" />
          <stop offset="1" stopColor="#E0480A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fl-in" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".5" stopColor="#FFF0B0" />
          <stop offset="1" stopColor="#FFD060" stopOpacity="0" />
        </linearGradient>
        <filter id="fl-blur" x="-80%" y="-20%" width="260%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <path d="M8 0 Q60 330 112 0 Z" fill="url(#fl-out)" filter="url(#fl-blur)" opacity=".9" />
      <g className="flame-anim">
        <path d="M14 0 Q60 300 106 0 Z" fill="url(#fl-out)" />
        <path d="M34 0 Q60 190 86 0 Z" fill="url(#fl-in)" />
      </g>
    </svg>
  );
}

// Dhuan ka ek gola. dir = -1 (left) / +1 (right). start = kab se shuru (0..1 progress)
function Puff({ p, dir, dist, size, start, rise = 0, className = "" }) {
  const opacity = useTransform(p, [start, start + 0.08, 0.72, 0.98], [0, 0.95, 0.55, 0]);
  const scale = useTransform(p, [start, 1], [0.35, 1.9]);
  const x = useTransform(p, [start, 1], [0, dir * dist]);
  const y = useTransform(p, [start, 1], [0, -rise]);
  return (
    <motion.span
      style={{ opacity, scale, x, y, width: size, height: size, marginLeft: -size / 2, bottom: -size / 3 }}
      className={`smoke absolute left-1/2 ${className}`}
    />
  );
}

const PUFFS = [
  { dir: -1, dist: 60, size: 150, start: 0.1, rise: 0 },
  { dir: 1, dist: 70, size: 160, start: 0.1, rise: 10 },
  { dir: -1, dist: 170, size: 190, start: 0.16, rise: 20 },
  { dir: 1, dist: 190, size: 200, start: 0.16, rise: 10 },
  { dir: -1, dist: 300, size: 220, start: 0.22, rise: 40 },
  { dir: 1, dist: 320, size: 230, start: 0.22, rise: 30 },
  { dir: -1, dist: 90, size: 170, start: 0.3, rise: 90 },
  { dir: 1, dist: 100, size: 170, start: 0.3, rise: 80 },
  { dir: 0, dist: 0, size: 200, start: 0.14, rise: 0 },
];

const LABELS = [
  [0.12, "STANDBY"],
  [0.28, "IGNITION"],
  [0.88, "LIFTOFF"],
  [2, "IN ORBIT"],
];

export default function RocketLaunch({ eyebrow, title, steps }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(reduce ? steps.length - 1 : 0);
  const [label, setLabel] = useState("STANDBY");

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 });

  // Rocket: pad par ruka rehta hai, phir accelerate hota hua nikal jata hai
  const y = useTransform(p, (v) => {
    const t = Math.max(0, (v - 0.22) / 0.78);
    return `${-(t * t * 150)}vh`;
  });
  // Engine chalte waqt hilna (shake)
  const shakeX = useTransform(p, (v) => (v > 0.14 && v < 0.5 ? Math.sin(v * 1400) * (v < 0.3 ? 2.2 : 3.4) : 0));
  const flameScale = useTransform(p, [0, 0.14, 0.3, 1], [0.02, 0.05, 1, 1.9]);
  const flameOpacity = useTransform(p, [0, 0.14, 0.2], [0, 0, 1]);
  const padGlow = useTransform(p, [0, 0.14, 0.3, 0.7, 0.9], [0.1, 0.25, 1, 0.6, 0]);
  const starsOpacity = useTransform(p, [0.2, 0.4], [0, 1]);
  const starsY = useTransform(p, [0.2, 1], ["0px", "1400px"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length * 0.999)));
    setLabel(LABELS.find(([t]) => v < t)[1]);
  });

  return (
    <section ref={ref} className={`relative border-t border-line ${reduce ? "" : "h-[460vh]"}`}>
      <div className={`${reduce ? "min-h-[80vh]" : "sticky top-0 h-screen"} overflow-hidden`}>
        {/* aasmaan: neela haze + taare jo launch ke baad neeche bhaagte hain */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,rgba(40,110,170,.22),transparent_60%)]" />
        {!reduce && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            {...{ style: { opacity: starsOpacity, backgroundPositionY: starsY, backgroundSize: "260px 260px", backgroundImage:
              "radial-gradient(1.5px 1.5px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 90px 120px,#cfe6ff,transparent),radial-gradient(2px 2px at 160px 60px,#fff,transparent),radial-gradient(1px 1px at 220px 190px,#ffe3b0,transparent),radial-gradient(1.5px 1.5px at 60px 220px,#fff,transparent)" } }}
          />
        )}

        <div className="container-x relative flex h-full items-center py-24">
          {/* LEFT: heading + steps */}
          <div className="relative z-10 max-w-xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="h2 mt-4">{title}</h2>
            <ol className="mt-8 space-y-3">
              {steps.map((s, i) => {
                const on = i <= active;
                return (
                  <li
                    key={s.title}
                    className={`flex gap-4 rounded-2xl border p-4 backdrop-blur transition-all duration-500 ${
                      i === active ? "border-brand/60 bg-brand/10 shadow-glow" : on ? "border-line bg-card/80" : "border-line bg-card/30 opacity-45"
                    }`}
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-all duration-500 ${on ? "bg-brand text-black shadow-glow" : "bg-white/10 text-body"}`}>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-tight">{s.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-body">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* RIGHT: launch scene */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[52%] md:right-[4%] md:w-[44%] lg:right-[6%] lg:w-[40%]" aria-hidden="true">
            {/* status chip */}
            <div className="absolute left-1/2 top-24 -translate-x-1/2 rounded-full border border-line bg-black/60 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-brand backdrop-blur">
              <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-brand" />
              {label}
            </div>

            {/* launch pad: zameen + orange glow (rocket ke saath hilta nahi) */}
            <motion.div style={reduce ? { opacity: 0.4 } : { opacity: padGlow }} className="absolute inset-x-[-10%] bottom-[-6%] h-[30%] bg-[radial-gradient(ellipse_at_50%_80%,rgba(255,150,40,.85),rgba(255,120,20,.25)_45%,transparent_70%)]" />
            <div className="absolute inset-x-[8%] bottom-[1.5%] h-3 rounded-[50%] bg-gradient-to-r from-transparent via-[#1b2432] to-transparent" />
            <div className="absolute inset-x-[22%] bottom-[2.5%] h-[3px] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            {/* dhuan (pad par) */}
            {!reduce && (
              <div className="absolute inset-x-0 bottom-[2%] h-0">
                {PUFFS.map((c, i) => (
                  <Puff key={i} p={p} {...c} className="" />
                ))}
              </div>
            )}

            {/* ROCKET + flame ek saath upar jaate hain */}
            <motion.div
              style={reduce ? undefined : { y, x: shakeX }}
              className="absolute bottom-[5%] left-1/2 aspect-[200/345] h-[min(50vh,460px)] -translate-x-1/2"
            >
              <RocketBody />
              <motion.div
                style={reduce ? { scaleY: 0.5, opacity: 0.9 } : { scaleY: flameScale, opacity: flameOpacity }}
                className="absolute left-1/2 top-[97%] aspect-[120/320] w-[46%] origin-top -translate-x-1/2"
              >
                <Flame />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
