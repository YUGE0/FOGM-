import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import DotField from "./DotField";
import Roll from "./Roll";
import { LOGIN_URL, REGISTER_URL } from "../data/site";

function toneFrom(el) {
  if (!el) return "bg-a";
  if (el.classList.contains("bg-b")) return "bg-b";
  if (el.classList.contains("bg-c")) return "bg-c";
  if (el.classList.contains("bg-a")) return "bg-a";
  return "bg-a";
}

function Action({ href, className, children }) {
  const label = <Roll>{children}</Roll>;
  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a className={className} href={href} data-fx target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link className={className} to={href} data-fx>
      {label}
    </Link>
  );
}

export default function CtaBand({
  title = "Make your move.",
  text = "Open a Standard account from $10. Multiple asset classes on MT4 and MT5.",
  buttonText = "Open an Account",
  buttonHref = REGISTER_URL,
  secondaryText = "Log in",
  secondaryHref = LOGIN_URL,
}) {
  const ref = useRef(null);
  const [tone, setTone] = useState("bg-a");

  useLayoutEffect(() => {
    setTone(toneFrom(ref.current?.previousElementSibling));
  }, []);

  return (
    <section ref={ref} className={`sec cta-sec ${tone}`}>
      <div className="cta-band">
        <DotField gap={24} a0={0.25} dot="#BFD0FF" hi="#FFFFFF" />
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="acts">
          <Action href={buttonHref} className="btn btn--light btn-lg">
            {buttonText}
          </Action>
          {secondaryHref && (
            <Action href={secondaryHref} className="btn btn--on-blue btn-lg">
              {secondaryText}
            </Action>
          )}
        </div>
      </div>
    </section>
  );
}
