import { Link } from "react-router-dom";
import lockup from "../assets/logo/devixo-lockup.png";   // navbar: D mark + DEVIXO (dark background ke liye)
import full from "../assets/logo/devixo-logo-full.png";   // footer: poora logo + "India Private Limited" + tagline
import mark from "../assets/logo/devixo-mark.png";        // sirf D mark

// ============ DEVIXO INDIA — LOGO ============
// Logo files: src/assets/logo/   (naya logo lagana ho to wahi files replace karo, code nahi badalna)
//   devixo-lockup.png          -> navbar (horizontal)
//   devixo-logo-full.png       -> footer (stacked, tagline ke saath)
//   devixo-mark.png            -> sirf icon
//   devixo-logo-full-light.png -> light background (print / document) ke liye, site mein use nahi hota
// Size sirf className se badlo (height do, width auto rehti hai).

export function LogoMark({ className = "h-8 w-auto" }) {
  return <img src={mark} alt="" width="320" height="289" className={className} aria-hidden="true" />;
}

export default function Logo({ variant = "lockup", className = "" }) {
  const isFull = variant === "full";
  return (
    <Link to="/" aria-label="Devixo India Private Limited — home" className={`inline-flex shrink-0 items-center ${className}`}>
      {isFull ? (
        <img
          src={full}
          alt="Devixo India Private Limited — Ideas for a brighter tomorrow"
          width="760"
          height="524"
          className="h-auto w-[180px] sm:w-[210px] md:w-[240px]"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <img
          src={lockup}
          alt="Devixo India"
          width="640"
          height="134"
          className="h-8 w-auto sm:h-9 lg:h-8 xl:h-10"
          decoding="async"
        />
      )}
    </Link>
  );
}
