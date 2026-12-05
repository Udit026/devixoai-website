// Product card ke upar ka tinted block (concentric circles + letter).
// Rang parent ke theme (accent) se aata hai.
export default function ProductMark({ letter }) {
  return (
    <div className="flex h-[180px] items-center justify-center rounded-xl border border-line bg-accent-tint md:h-[240px]" /* pehle h-[114px] tha — 2 products ke liye bada kiya */ aria-hidden="true">
      <svg viewBox="0 0 80 80" className="h-28 w-28 md:h-36 md:w-36"> {/* pehle h-20 w-20 */}
        <circle cx="40" cy="40" r="38" fill="none" className="stroke-accent" strokeWidth="1.2" opacity=".8" />
        <circle cx="40" cy="40" r="27" fill="none" className="stroke-accent" strokeWidth="1.2" opacity=".9" />
        <rect x="27" y="27" width="26" height="26" rx="8" className="fill-accent" />
        <text x="40" y="45.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#050506">{letter}</text>
      </svg>
    </div>
  );
}
