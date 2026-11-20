import { Link } from "react-router-dom";

// Ek hi button component:
//   to="/contact"      -> internal page link
//   to="#products"     -> isi page ke section par scroll
//   href="https://..." -> external link (naye tab mein)
//   onClick / type     -> normal button
// variant: "primary" (blue) ya "outline" (white)
export default function Button({ to, href, variant = "primary", children, className = "", ...rest }) {
  const cls = `${variant === "outline" ? "btn-outline" : "btn-primary"} ${className}`;
  if (to && to.startsWith("#")) return <a href={to} className={cls} {...rest}>{children}</a>;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}
