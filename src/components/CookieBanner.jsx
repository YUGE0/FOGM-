import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("fo-cookie") !== "1") setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="cookie show" role="region" aria-label="Cookie notice">
      <p>
        This website uses cookies to ensure you get the best experience on our website.{" "}
        <Link to="/legal/data-protection#cookies">What are cookies?</Link>
      </p>
      <button
        className="btn btn--primary btn-sm"
        type="button"
        onClick={() => {
          setShow(false);
          try {
            localStorage.setItem("fo-cookie", "1");
          } catch {
            /* ignore */
          }
        }}
      >
        That's fine
      </button>
    </div>
  );
}
