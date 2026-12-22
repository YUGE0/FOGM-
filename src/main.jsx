import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate, useParams } from "react-router-dom";
import "./styles/global.css";
import "./styles/v17.css";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Accounts from "./pages/Accounts";
import Pricing from "./pages/Pricing";
import Deposits from "./pages/Deposits";
import MarketPage from "./pages/MarketPage";
import PlatformPage from "./pages/PlatformPage";
import About from "./pages/About";
import WhyFastone from "./pages/WhyFastone";
import Contact from "./pages/Contact";
import Partners from "./pages/Partners";
import Liquidity from "./pages/Liquidity";
import Faqs from "./pages/Faqs";
import Education from "./pages/Education";
import EducationArticle from "./pages/EducationArticle";
import Legal from "./pages/Legal";
import LegalDoc from "./pages/LegalDoc";
import Complaints from "./pages/Complaints";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "trading/accounts", element: <Accounts /> },
      { path: "trading/pricing", element: <Pricing /> },
      { path: "trading/deposits-withdrawals", element: <Deposits /> },
      { path: "markets/:market", element: <MarketPage /> },
      { path: "platforms/:platform", element: <PlatformPage /> },
      { path: "company/about", element: <About /> },
      { path: "company/why-fastone", element: <WhyFastone /> },
      { path: "company/regulation", element: <Navigate to="/legal" replace /> },
      { path: "company/journey", element: <Navigate to="/company/about" replace /> },
      { path: "contact", element: <Contact /> },
      { path: "partners", element: <Partners /> },
      { path: "liquidity", element: <Liquidity /> },
      { path: "faqs", element: <Faqs /> },
      { path: "education", element: <Education /> },
      { path: "education/:slug", element: <EducationArticle /> },
      { path: "legal", element: <Legal /> },
      { path: "legal/:slug", element: <LegalDoc /> },
      { path: "complaints", element: <Complaints /> },

      // Redirects from old site URLs
      { path: "account-comparison", element: <Navigate to="/trading/accounts" replace /> },
      { path: "pricing-model", element: <Navigate to="/trading/pricing" replace /> },
      { path: "deposits-and-withdrawls", element: <Navigate to="/trading/deposits-withdrawals" replace /> },
      { path: "currencies", element: <Navigate to="/markets/currencies" replace /> },
      { path: "metals", element: <Navigate to="/markets/metals" replace /> },
      { path: "energy", element: <Navigate to="/markets/energy" replace /> },
      { path: "indices", element: <Navigate to="/markets/indices" replace /> },
      { path: "cfd", element: <Navigate to="/markets/futures" replace /> },
      { path: "markets/cfd", element: <Navigate to="/markets/futures" replace /> },
      { path: "about", element: <Navigate to="/company/about" replace /> },
      { path: "why-choose-us", element: <Navigate to="/company/why-fastone" replace /> },
      { path: "regulation", element: <Navigate to="/legal" replace /> },
      { path: "journey", element: <Navigate to="/company/about" replace /> },
      { path: "crypto", element: <Navigate to="/markets/crypto" replace /> },
      { path: "legal/service-availability", element: <Navigate to="/legal#restricted" replace /> },
      { path: "legal/risk-disclosure", element: <Navigate to="/legal/risk-warning" replace /> },
      { path: "legal/privacy-policy", element: <Navigate to="/legal/data-protection" replace /> },
      { path: "legal/mauritius-disclosure", element: <Navigate to="/legal" replace /> },
      { path: "legal/additional-risk-disclosure", element: <Navigate to="/legal/risk-warning" replace /> },
      { path: "legal/terms-and-conditions", element: <Navigate to="/legal" replace /> },
      { path: "legal/security-statement-and-privacy-policy", element: <Navigate to="/legal/data-protection" replace /> },
      { path: "legal/regulatory-disclaimers", element: <Navigate to="/legal" replace /> },
      { path: "legal/kyc-aml", element: <Navigate to="/legal" replace /> },
      { path: "introducing-broker", element: <Navigate to="/partners" replace /> },
      { path: "education-hub", element: <Navigate to="/education" replace /> },
      { path: "education-hub/:slug", element: <EducationHubRedirect /> },
      { path: "kyc-aml", element: <Navigate to="/legal" replace /> },
      { path: "data-protection", element: <Navigate to="/legal/data-protection" replace /> },
      { path: "desktop/metatrader4", element: <Navigate to="/platforms/metatrader-4" replace /> },
      { path: "desktop/metatrader5", element: <Navigate to="/platforms/metatrader-5" replace /> },
      { path: "mobile/metatrader4", element: <Navigate to="/platforms/metatrader-4" replace /> },
      { path: "mobile/metatrader5", element: <Navigate to="/platforms/metatrader-5" replace /> },
      { path: "web/metatrader4", element: <Navigate to="/platforms/metatrader-4" replace /> },
      { path: "web/metatrader5", element: <Navigate to="/platforms/metatrader-5" replace /> },

      { path: "*", element: <NotFound /> },
    ],
  },
]);

// /education-hub/<article> → /education/<article>
function EducationHubRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/education/${slug}`} replace />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
