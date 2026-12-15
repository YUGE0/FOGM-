import { Link } from "react-router-dom";
import DotField from "./DotField";
import Roll from "./Roll";
import { LOGIN_URL, REGISTER_URL } from "../data/site";

function Action({ href, className, children }) {
  const label = <Roll>{children}</Roll>;
  if (href.startsWith("http")) {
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
  text = "Open a Standard account from $10 and trade currencies, metals, energy, indices and futures on MT4 and MT5.",
  buttonText = "Create Account",
  buttonHref = REGISTER_URL,
  secondaryText = "Log in",
  secondaryHref = LOGIN_URL,
}) {
  return (
    <section className="sec cta-sec">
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
