import ProductPage from "./ProductPage";
import { getProduct } from "../../data/products";

// URL: /products/net2school   |   content: src/data/products.js
export default function Net2school() {
  return <ProductPage product={getProduct("net2school")} />;
}
