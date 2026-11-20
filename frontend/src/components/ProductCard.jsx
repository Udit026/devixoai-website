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
      <Link to={product.path} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
        Explore {product.name} <HiArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}
