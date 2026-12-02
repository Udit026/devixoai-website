// Hero ke right side ki illustration (SVG, koi image file nahi chahiye).
//
// variant="stack"  -> layered slabs wali illustration (Home, About, Industries, Technology)
// variant="panels" -> browser-window jisme 3 tiles hain (Products, product pages, AI, Software, Contact)
//
// panels ke liye:  tiles = "bars" | "photos" | "circles",  labels = ["a","b","c"]
// caption = neeche-left wala chhota chip.  Rang page ke theme (accent) se aata hai.

function Dots() {
  return (
    <>
      <circle cx="97" cy="112" r="3.5" className="fill-accent" opacity=".7" />
      <circle cx="434" cy="72" r="3.5" className="fill-accent" opacity=".7" />
      <circle cx="474" cy="248" r="3.5" className="fill-accent" opacity=".7" />
      <circle cx="125" cy="280" r="3.5" className="fill-accent" opacity=".7" />
    </>
  );
}

function Rings() {
  return (
    <g fill="none" className="stroke-accent">
      {[1, 0.88, 0.76, 0.64, 0.52, 0.4].map((k) => (
        <ellipse key={k} cx="310" cy="190" rx={230 * k} ry={146 * k} strokeWidth="1" opacity=".28" />
      ))}
    </g>
  );
}

function Stack() {
  // 5 slabs, neeche se upar. Rang aur size yahan badal sakte ho.
  const tops = ["#6B4207", "#8C5709", "#B8730C", "#E39A1B", "#FFC25A"];
  const slabs = tops.map((top, i) => ({ top, cx: 278 + i * 12.5, cy: 240 - i * 30 }));
  const w = 105, h = 48, t = 18;
  return (
    <g>
      {slabs.map(({ top, cx, cy }, i) => (
        <g key={i}>
          <polygon points={`${cx - w},${cy} ${cx},${cy + h} ${cx},${cy + h + t} ${cx - w},${cy + t}`} fill="#5A3606" />
          <polygon points={`${cx},${cy + h} ${cx + w},${cy} ${cx + w},${cy + t} ${cx},${cy + h + t}`} fill="#9A5F0A" />
          <polygon points={`${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`} fill={top} />
        </g>
      ))}
      {/* top par check-mark */}
      <polyline
        points={`${328 - 32},${120 - 6} ${328 - 6},${120 + 9} ${328 + 36},${120 - 20}`}
        fill="none" stroke="#1A1306" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
      />
    </g>
  );
}

function TileContent({ kind }) {
  if (kind === "photos") {
    const cols = ["#A593EA", "#B9A8EE", "#B4B7F2"];
    return (
      <g>
        {cols.map((c, i) => (
          <g key={i}>
            <rect x="8" y={10 + i * 33} width="120" height="28" rx="5" fill={c} />
            <polyline points={`14,${34 + i * 33} 40,${22 + i * 33} 64,${32 + i * 33} 92,${18 + i * 33} 122,${30 + i * 33}`} fill="none" stroke="#fff" strokeWidth="1.3" opacity=".8" />
          </g>
        ))}
      </g>
    );
  }
  if (kind === "circles") {
    return (
      <g>
        <circle cx="68" cy="39" r="26" fill="#47B3A0" />
        <rect x="10" y="73" width="116" height="4" rx="2" fill="#fff" />
      </g>
    );
  }
  // bars (default)
  return (
    <g>
      <rect x="8" y="14" width="102" height="5" rx="2.5" className="fill-accent" opacity=".75" />
      <rect x="8" y="26" width="84" height="4" rx="2" fill="#fff" opacity=".9" />
      <rect x="8" y="36" width="52" height="4" rx="2" fill="#fff" opacity=".9" />
    </g>
  );
}

function Panels({ tiles, labels }) {
  const xs = [75, 217, 359];
  return (
    <g>
      <rect x="66" y="74" width="446" height="245" rx="14" fill="#000" opacity=".5" />
      <rect x="62" y="68" width="446" height="245" rx="14" fill="#0C0C0F" stroke="rgba(255,255,255,.12)" />
      <rect x="62" y="68" width="446" height="30" rx="14" className="fill-surface" />
      <rect x="62" y="84" width="446" height="14" className="fill-surface" />
      <circle cx="74" cy="83" r="2.6" className="fill-accent" />
      <circle cx="84" cy="83" r="2.6" fill="#3a3a44" />
      <circle cx="94" cy="83" r="2.6" fill="#3a3a44" />
      {xs.map((x, i) => (
        <g key={i} transform={`translate(${x} 109)`}>
          <rect width="136" height="192" rx="8" className="fill-accent-tint" />
          <TileContent kind={tiles} />
          <text x="6" y="184" fontSize="12" fontWeight="500" className="fill-accent">{labels?.[i]}</text>
        </g>
      ))}
    </g>
  );
}

export default function HeroArt({ variant = "panels", tiles = "bars", labels = [], caption }) {
  return (
    <div className="dots-bg relative aspect-[572/402] w-full animate-float overflow-hidden rounded-[28px] border border-line bg-accent-tint shadow-window" role="img" aria-label={caption || "Illustration"}>
      <svg viewBox="0 0 572 402" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <Rings />
        {variant === "stack" ? (
          <>
            <Stack />
            <Dots />
          </>
        ) : (
          <Panels tiles={tiles} labels={labels} />
        )}
      </svg>
      {caption && (
        <span className="absolute bottom-3 left-3 rounded-full border border-line bg-black/70 px-3 py-1 backdrop-blur text-[11px] font-semibold text-accent md:text-xs">
          {caption}
        </span>
      )}
    </div>
  );
}
