import dynamic from "next/dynamic";

// The existing React Router app remains client rendered inside Next's catch-all
// page so every current URL and legacy redirect keeps working.
const App = dynamic(() => import("../src/main"), { ssr: false });

export default function SitePage() {
  return <App />;
}
