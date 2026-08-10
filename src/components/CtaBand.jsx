import { Link } from "react-router-dom";
import { REGISTER_URL } from "../data/site";

export default function CtaBand({
  title = "Ready to start trading?",
  text = "Open an account in minutes and access global markets with FOGM.",
  buttonText = "Open Account",
  buttonHref = REGISTER_URL,
  kicker = "Get started",
}) {
  const external = buttonHref.startsWith("http");
  return (
    <section className="cta-full">
      <div className="container">
        <div className="cta-full__kicker">{kicker}</div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        {external ? (
          <a href={buttonHref} className="btn btn--primary">
            {buttonText}
          </a>
        ) : (
          <Link to={buttonHref} className="btn btn--primary">
            {buttonText}
          </Link>
        )}
      </div>
    </section>
  );
}
