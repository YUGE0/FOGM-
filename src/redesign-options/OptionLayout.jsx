import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Footer, Header } from "./Chrome";
import { OPTION_IDS, useOption } from "./useOption";
import "./options.css";
import "./paxos.css";
import "./classic.css";

export default function OptionLayout() {
  const { option } = useOption();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const name = option ? option[0].toUpperCase() + option.slice(1) : "Options";
    document.title = `FOGM · ${name}`;
  }, [pathname, option]);

  if (!OPTION_IDS.includes(option)) return <Navigate to="/options" replace />;

  return (
    <div className={`ro ro-app opt-${option}`}>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
