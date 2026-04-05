import { Outlet } from "react-router-dom";
import HeaderMain from "../components/HeaderMain";
import { Footer } from "../components/Footer";
import PriceTicker from "../components/PriceTicker";

function LightLayout() {
  return (
    <div className="light-mode">
      <header className="page-header">
        <HeaderMain mode="light" />
      </header>
      <PriceTicker />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default LightLayout;
