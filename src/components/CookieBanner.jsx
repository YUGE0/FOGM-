import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const KEY = "fogm-cookie-ok";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(localStorage.getItem(KEY) !== "1");
  }, []);

  if (!show) return null;

  return (
    <div className="cookie" role="region" aria-label="Cookie notice">
      <p>
        This website uses cookies to ensure you get the best experience on our website.{" "}
        <Link to="/legal/data-protection">What are cookies?</Link>
      </p>
      <button
        className="btn btn--primary btn-sm"
        type="button"
        onClick={() => {
          localStorage.setItem(KEY, "1");
          setShow(false);
        }}
      >
        That's fine
      </button>
    </div>
  );
}
