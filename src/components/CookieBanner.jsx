import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Btn from "./Btn";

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
    <div
      className="fixed right-4 bottom-4 left-4 z-[60] ml-auto flex max-w-[460px] items-center gap-4 rounded-[22px] border border-white/[0.12] bg-[rgba(10,20,40,0.92)] px-[18px] py-4 text-[14px] leading-[1.5] text-[#c3cfe6] shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-[20px] max-[640px]:flex-col max-[640px]:items-stretch"
      role="region"
      aria-label="Cookie notice"
    >
      <p className="m-0 flex-1">
        This website uses cookies to ensure you get the best experience on our website.{" "}
        <Link to="/legal/data-protection#cookies">What are cookies?</Link>
      </p>
      <Btn
        size="sm"
        fx={false}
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
      </Btn>
    </div>
  );
}
