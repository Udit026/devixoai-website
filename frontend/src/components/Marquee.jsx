// Seedha chalti hui text-strip. items = ["AI & automation", ...]
export default function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-line py-5"
      style={{ WebkitMaskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)", maskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)" }}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-lg font-semibold text-navy/70 md:text-2xl">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}
