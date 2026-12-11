import Seo from "./Seo";
import { themeVars } from "../data/themes";

// Har page isse wrap hota hai: SEO title/description + page ka accent theme set karta hai.
// theme options: src/data/themes.js  (brand, violet, clicknshare, net2school, schoolmanagement)
export default function Page({ title, description, theme = "brand", children }) {
  return (
    <div style={themeVars(theme)}>
      <Seo title={title} description={description} />
      {children}
    </div>
  );
}
