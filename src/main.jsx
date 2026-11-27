import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "./reset.css";
import Picker from "./redesign-options/Picker";
import OptionLayout from "./redesign-options/OptionLayout";
import OptionHome from "./redesign-options/Homes";
import {
  AboutPage,
  AccountsPage,
  ArticlePage,
  ComplaintsPage,
  ContactPage,
  DepositsPage,
  EducationPage,
  FaqsPage,
  JourneyPage,
  LegalDocPage,
  LegalPage,
  LiquidityPage,
  MarketPage,
  MissingPage,
  PartnersPage,
  PlatformPage,
  PricingPage,
  RegulationPage,
  WhyPage,
} from "./redesign-options/Pages";

const optionRoutes = [
  { index: true, element: <OptionHome /> },
  { path: "trading/accounts", element: <AccountsPage /> },
  { path: "trading/pricing", element: <PricingPage /> },
  { path: "trading/deposits-withdrawals", element: <DepositsPage /> },
  { path: "markets/:market", element: <MarketPage /> },
  { path: "platforms/:platform", element: <PlatformPage /> },
  { path: "company/about", element: <AboutPage /> },
  { path: "company/why-fastone", element: <WhyPage /> },
  { path: "company/regulation", element: <RegulationPage /> },
  { path: "company/journey", element: <JourneyPage /> },
  { path: "contact", element: <ContactPage /> },
  { path: "partners", element: <PartnersPage /> },
  { path: "liquidity", element: <LiquidityPage /> },
  { path: "faqs", element: <FaqsPage /> },
  { path: "education", element: <EducationPage /> },
  { path: "education/:slug", element: <ArticlePage /> },
  { path: "legal", element: <LegalPage /> },
  { path: "legal/:slug", element: <LegalDocPage /> },
  { path: "complaints", element: <ComplaintsPage /> },
  { path: "*", element: <MissingPage /> },
];

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/options" replace /> },
  { path: "/options", element: <Picker /> },
  { path: "/options/:option", element: <OptionLayout />, children: optionRoutes },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
