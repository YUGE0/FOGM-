import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
import PriceTicker from "../components/PriceTicker";
import CookieBanner from "../components/CookieBanner";
import usePageTracking from "../hooks/usePageTracking";
import { Suspense } from "react";
import SpinnerFullPage from "../components/SpinnerFullPage";

function Root() {
  usePageTracking();
  
  return (
    <div className="root-container">
      <header className="above-header">
        <PriceTicker />
      </header>

      <main id="main-content">
        <Suspense fallback={<SpinnerFullPage />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <CookieBanner />
    </div>
  );
}

export default Root;
