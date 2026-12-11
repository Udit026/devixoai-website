import ProductPage from "./ProductPage";
import { getProduct } from "../../data/products";

// URL: /products/school-management   |   content: src/data/products.js
export default function SchoolManagement() {
  return <ProductPage product={getProduct("school-management")} />;
}
