import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import ProductMark from "./ProductMark";
import { themeVars } from "../data/themes";

// Product ka card (Home + Products page). `product` = src/data/products.js ka ek item.
// desc="short" -> Home wala chhota text,  desc="list" -> Products page wala lamba text.
export default function ProductCard({ product, desc = "short" }) {
  return (
    <div style={themeVars(product.theme)} className="card">
      <ProductMark letter={product.letter} />
      <h3 className="mt-4 text-xl font-bold">{product.name}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-body">
        {desc === "list" ? product.listDesc : product.shortDesc}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link to={product.path} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
          Explore {product.name} <HiArrowUpRight aria-hidden="true" />
        </Link>
        {/* Live website link (naye tab mein) — sirf jab products.js mein externalUrl ho */}
        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${product.externalLabel || `Visit ${product.name}`} (opens in a new tab)`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy/80 transition-colors hover:text-brand"
          >
            {product.externalLabel || `Visit ${product.name}`} <HiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
