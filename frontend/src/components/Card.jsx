import { HiOutlineSquares2X2 } from "react-icons/hi2";

// Standard info card.  num="01" dene par numbered step card banta hai,
// warna chhota icon chip dikhta hai. `icon` se apna react-icon de sakte ho.
export default function Card({ title, text, num, icon: Icon = HiOutlineSquares2X2, children }) {
  return (
    <div className="card">
      <span className="chip" aria-hidden="true">
        {num ? num : <Icon className="text-sm" />}
      </span>
      <h3 className="text-lg font-bold leading-snug text-navy">{title}</h3>
      {text && <p className="mt-2 text-[15px] leading-relaxed text-body">{text}</p>}
      {children}
    </div>
  );
}
