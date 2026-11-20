import ProductPage from "./ProductPage";
import { getProduct } from "../../data/products";

// URL: /products/kiddy-wallet   |   content: src/data/products.js
export default function KiddyWallet() {
  return <ProductPage product={getProduct("kiddy-wallet")} />;
}
