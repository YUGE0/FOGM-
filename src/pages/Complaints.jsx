import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

export default function Complaints() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "-"}\nAccount: ${data.get("account") || "-"}\n\n${data.get("complaint")}`;
    window.location.href = `mailto:admin@fastonemarkets.com?subject=${encodeURIComponent("Complaint")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal", href: "/legal" }, { name: "Complaints" }]}
        title="Complaints."
        description="If you have any complaint, tell us using the form below. We will respond to your complaints within 1 day."
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2>Fastone Markets Limited</h2>
            <p>Address information</p>
            <p>PKF CORPORATE SERVICES LTD, 1st floor, Meridian Place, Choc Estate, Castries, Saint Lucia.</p>
            <p>
              Mail<br />
              <a href="mailto:admin@fastonemarkets.com">admin@fastonemarkets.com</a>
            </p>
            <h3>General questions?</h3>
            <p>
              For anything that isn't a complaint, our support team is at{" "}
              <a href="mailto:support@fogm.com">support@fogm.com</a>.
            </p>
            <Link to="/contact" className="btn btn--ghost">Contact Us</Link>
          </div>
          <form className="site-form" onSubmit={onSubmit}>
            <h2>Submit a complaint</h2>
            <p>If you have any complaint, please fill in the form below. We will respond to your complaints within 1 day.</p>
            <label>
              Full name *
              <input name="name" required />
            </label>
            <label>
              Email *
              <input name="email" type="email" required />
            </label>
            <label>
              Phone (optional)
              <input name="phone" />
            </label>
            <label>
              Trading account number (optional)
              <input name="account" />
            </label>
            <label>
              Your complaint *
              <textarea name="complaint" required />
            </label>
            <button className="btn btn--primary" type="submit">Send</button>
            {sent && (
              <p className="form-ok">
                Your email app should now be open with your complaint. If nothing happened, email us directly at{" "}
                <a href="mailto:admin@fastonemarkets.com">admin@fastonemarkets.com</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <CtaBand
        title="Have a general question?"
        text="For anything that isn't a complaint, our support team is at support@fogm.com."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
