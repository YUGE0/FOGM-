import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
import usePageTracking from "../hooks/usePageTracking";
import { Suspense } from "react";
import SpinnerFullPage from "../components/SpinnerFullPage";

function RootNoTicker() {
  usePageTracking();
  
  return (
    <div className="root-container">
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

export default RootNoTicker;
