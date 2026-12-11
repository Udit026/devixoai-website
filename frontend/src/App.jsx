import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ClicknShare from "./pages/products/ClicknShare";
import Net2school from "./pages/products/Net2school";
import SchoolManagement from "./pages/products/SchoolManagement";
// import KiddyWallet from "./pages/products/KiddyWallet"; // Kiddy Wallet commented out
import AIAutomation from "./pages/AIAutomation";
import SoftwareDevelopment from "./pages/SoftwareDevelopment";
import Industries from "./pages/Industries";
import Technology from "./pages/Technology";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// ============ ROUTES (11 pages — School Management naya, Kiddy Wallet page commented out) ============
// Naya page jodna ho: pages/ mein file banao, upar import karo, neeche ek <Route> jodo,
// aur menu mein dikhana ho to src/data/site.js mein link jodo.
export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/clicknshare" element={<ClicknShare />} />
        <Route path="/products/net2school" element={<Net2school />} />
        <Route path="/products/school-management" element={<SchoolManagement />} />
        {/* <Route path="/products/kiddy-wallet" element={<KiddyWallet />} /> */}
        <Route path="/ai-automation" element={<AIAutomation />} />
        <Route path="/software-development" element={<SoftwareDevelopment />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  );
}
