import { lazy } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import Root from "./layouts/Root.jsx";
import RootNoTicker from "./layouts/RootNoTicker.jsx";
import ErrorPage from "./error-page.jsx";
import { Toaster } from "react-hot-toast";

const Landing = lazy(() => import("./pages/Landing.jsx"));
const PricingModel = lazy(() => import("./pages/PricingModel.jsx"));
const AccountComparison = lazy(() => import("./pages/AccountComparison.jsx"));
const Currencies = lazy(() => import("./pages/Currencies.jsx"));
const Metals = lazy(() => import("./pages/Metals.jsx"));
const Energy = lazy(() => import("./pages/Energy.jsx"));
const Indices = lazy(() => import("./pages/Indices.jsx"));
const CFD = lazy(() => import("./pages/CFD.jsx"));
const AboutFastone = lazy(() => import("./pages/AboutFastone.jsx"));
const Regulations = lazy(() => import("./pages/Regulations.jsx"));
const KycAml = lazy(() => import("./pages/KycAml.jsx"));
const ContactUs = lazy(() => import("./pages/ContactUs.jsx"));
const WhyChooseUS = lazy(() => import("./pages/WhyChooseUS.jsx"));
const IntroducingBroker = lazy(() => import("./pages/IntroducingBroker.jsx"));
const DesktopMetaTrader4 = lazy(() => import("./pages/DesktopMetaTrader4.jsx"));
const DesktopMetaTrader5 = lazy(() => import("./pages/DesktopMetaTrader5.jsx"));
const MobileMetaTrader4 = lazy(() => import("./pages/MobileMetaTrader4.jsx"));
const MobileMetaTrader5 = lazy(() => import("./pages/MobileMetaTrader5.jsx"));
const WebMetaTrader4 = lazy(() => import("./pages/WebMetaTrader4.jsx"));
const MetaTrader4 = lazy(() => import("./pages/MetaTrader4.jsx"));
const MetaTrader5 = lazy(() => import("./pages/MetaTrader5.jsx"));
const MarketUpdates = lazy(() => import("./pages/MarketUpdates.jsx"));
const Complaints = lazy(() => import("./pages/Complaints.jsx"));
const Legal = lazy(() => import("./pages/Legal.jsx"));
const DataProtection = lazy(() => import("./pages/DataProtection.jsx"));
const Faqs = lazy(() => import("./pages/Faqs.jsx"));
const DepositsWithdrawls = lazy(() => import("./pages/DepositsWithdrawls.jsx"));
const RiskWarning = lazy(() => import("./pages/RiskWarning.jsx"));
const SecurityAndPrivacyPolicy = lazy(
  () => import("./pages/SecurityAndPrivacyPolicy.jsx"),
);
const AdditionalRiskDisclosure = lazy(
  () => import("./pages/AdditionalRiskDisclosure.jsx"),
);
const RegulatoryDisclaimers = lazy(
  () => import("./pages/RegulatoryDisclaimers.jsx"),
);
const LegalTerms = lazy(() => import("./pages/LegalTerms.jsx"));
const AppComingSoon = lazy(() => import("./pages/AppComingSoon.jsx"));
const Insights = lazy(() => import("./pages/Insights.jsx"));
const Events = lazy(() => import("./pages/Events.jsx"));
const DepositFund = lazy(() => import("./pages/DepositFund.jsx"));
const PaymentConfirmation = lazy(
  () => import("./pages/PaymentConfirmation.jsx"),
);
const CheesePayPaymentConfirmation = lazy(
  () => import("./pages/CheesePayPaymentConfirmation.jsx"),
);
const UpdateNewsButton = lazy(
  () => import("./components/UpdateNewsButton.jsx"),
);

// import PricingModel from "./pages/PricingModel.jsx";
// import AccountComparison from "./pages/AccountComparison.jsx";
// import Currencies from "./pages/Currencies.jsx";
// import Metals from "./pages/Metals.jsx";
// import Energy from "./pages/Energy.jsx";
// import Indices from "./pages/Indices.jsx";
// import CFD from "./pages/CFD.jsx";
// import AboutFastone from "./pages/AboutFastone.jsx";
// import Regulations from "./pages/Regulations.jsx";
// import KycAml from "./pages/KycAml.jsx";
// import ContactUs from "./pages/ContactUs.jsx";
// import WhyChooseUS from "./pages/WhyChooseUS.jsx";
// import IntroducingBroker from "./pages/IntroducingBroker.jsx";
// import DesktopMetaTrader4 from "./pages/DesktopMetaTrader4.jsx";
// import DesktopMetaTrader5 from "./pages/DesktopMetaTrader5.jsx";
// import MobileMetaTrader4 from "./pages/MobileMetaTrader4.jsx";
// import MobileMetaTrader5 from "./pages/MobileMetaTrader5.jsx";
// import WebMetaTrader4 from "./pages/WebMetaTrader4.jsx";
// import UpdateNewsButton from "./components/UpdateNewsButton.jsx";
// import MarketUpdates from "./pages/MarketUpdates.jsx";
// import Complaints from "./pages/Complaints.jsx";
// import Legal from "./pages/Legal.jsx";
// import DataProtection from "./pages/DataProtection.jsx";
// import Faqs from "./pages/Faqs.jsx";
// import DepositsWithdrawls from "./pages/DepositsWithdrawls.jsx";
// import RiskWarning from "./pages/RiskWarning.jsx";
// import SecurityAndPrivacyPolicy from "./pages/SecurityAndPrivacyPolicy.jsx";
// import AdditionalRiskDisclosure from "./pages/AdditionalRiskDisclosure.jsx";
// import RegulatoryDisclaimers from "./pages/RegulatoryDisclaimers.jsx";
// import LegalTerms from "./pages/LegalTerms.jsx";
// import AppComingSoon from "./pages/AppComingSoon.jsx";
// import Landing from "./pages/Landing.jsx";
// import MetaTrader4 from "./pages/MetaTrader4.jsx";
// import MetaTrader5 from "./pages/MetaTrader5.jsx";
// import Insights from "./pages/Insights.jsx";
// import Events from "./pages/Events.jsx";
// import DepositFund from "./pages/DepositFund.jsx";
// import PaymentConfirmation from "./pages/PaymentConfirmation.jsx";
// import CheesePayPaymentConfirmation from "./pages/CheesePayPaymentConfirmation.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      {
        path: "deposit-fund",
        element: <DepositFund />, // Add DepositFund here
      },
      // Add this new route for Deposit Fund
      {
        path: "cheese-pay-payment-confirmation",
        element: <CheesePayPaymentConfirmation />, // Add DepositFund here
      },
      {
        path: "payment-confirmation",
        element: <PaymentConfirmation />, // Add DepositFund here
      },
      {
        path: "withdraw",
        element: <CheeseepayWithdrawal />,
      },
      {
        path: "pricing-model",
        element: <PricingModel />,
      },
      {
        path: "account-comparison",
        element: <AccountComparison />,
      },
      {
        path: "metals",
        element: <Metals />,
      },
      {
        path: "energy",
        element: <Energy />,
      },
      {
        path: "indices",
        element: <Indices />,
      },
      {
        path: "cfd",
        element: <CFD />,
      },
      {
        path: "about",
        element: <AboutFastone />,
      },
      {
        path: "why-choose-us",
        element: <WhyChooseUS />,
      },
      {
        path: "contact",
        element: <ContactUs />,
      },
      {
        path: "regulation",
        element: <Regulations />,
      },
      {
        path: "kyc-aml",
        element: <KycAml />,
      },
      {
        path: "legal",
        element: <Legal />,
      },
      {
        path: "legal/risk-warning",
        element: <RiskWarning />,
      },
      {
        path: "legal/security-statement-and-privacy-policy",
        element: <SecurityAndPrivacyPolicy />,
      },
      {
        path: "legal/additional-risk-disclosure",
        element: <AdditionalRiskDisclosure />,
      },
      {
        path: "legal/regulatory-disclaimers",
        element: <RegulatoryDisclaimers />,
      },
      {
        path: "legal/terms-and-conditions",
        element: <LegalTerms />,
      },

      {
        path: "data-protection",
        element: <DataProtection />,
      },
      {
        path: "complaints",
        element: <Complaints />,
      },
      {
        path: "introducing-broker",
        element: <IntroducingBroker />,
      },
      {
        path: "desktop/metatrader4",
        element: <DesktopMetaTrader4 />,
      },
      {
        path: "metatrader4",
        element: <MetaTrader4 />,
      },
      { path: "metatrader5", element: <MetaTrader5 /> },
      {
        path: "desktop/metatrader5",
        element: <DesktopMetaTrader5 />,
      },
      {
        path: "mobile/metatrader4",
        element: <MobileMetaTrader4 />,
      },
      {
        path: "mobile/metatrader5",
        element: <MobileMetaTrader5 />,
      },
      {
        path: "web/metatrader4",
        element: <WebMetaTrader4 />,
      },
      {
        path: "web/metatrader5",
        element: <WebMetaTrader4 />,
      },
      {
        path: "market-updates",
        element: <MarketUpdates />,
      },
      {
        path: "events-webinars",
        element: <Events />,
      },
      {
        path: "update-news-manually",
        element: <UpdateNewsButton />,
      },
      {
        path: "faqs",
        element: <Faqs />,
      },
      {
        path: "deposits-and-withdrawls",
        element: <DepositsWithdrawls />,
      },
      {
        path: "app-coming-soon",
        element: <AppComingSoon />,
      },
      {
        path: "insights",
        element: <Insights />,
      },
    ],
  },
  {
    path: "/currencies",
    element: <RootNoTicker />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Currencies />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  // <React.StrictMode>
  <>
    <Toaster position="bottom-center" />
    <RouterProvider router={router} />
  </>,
  // </React.StrictMode>
);
