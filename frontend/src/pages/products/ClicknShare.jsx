import ProductPage from "./ProductPage";
import { getProduct } from "../../data/products";

// URL: /products/clicknshare   |   content: src/data/products.js
export default function ClicknShare() {
  return <ProductPage product={getProduct("clicknshare")} />;
}
