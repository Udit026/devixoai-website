import { Link } from "react-router-dom";

// Devixo logo (mockup wala "V" mark + wordmark).
// ASLI LOGO LAGANA HAI? Neeche ka <svg> + <span> hata kar apni image lagao, jaise:
//   import logo from "../assets/Devixo.png";
//   <img src={logo} alt="Devixo India" className="h-9 w-auto" />
export function LogoMark({ className = "h-8 w-8" }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#F5A524" />
      <path d="M8.5 10.5 16 22.5l7.5-12" fill="none" stroke="#050506" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link to="/" aria-label="Devixo India home" className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex items-baseline gap-1 leading-none">
        <span className="text-[26px] font-bold tracking-tight text-navy">devixo</span>
        <span className="text-[10px] font-bold uppercase text-brand">India</span>
      </span>
    </Link>
  );
}
