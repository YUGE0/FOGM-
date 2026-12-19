import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

function mailto(subject, body) {
  window.location.href = `mailto:support@fogm.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [sent, setSent] = useState("");
  const [callbackSent, setCallbackSent] = useState(false);

  const onMessage = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    mailto(
      `Website message: ${data.get("topic") || "Other"}`,
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "-"}\nCountry: ${data.get("country") || "-"}\n\n${data.get("message")}`
    );
    setSent("message");
  };

  const onCallback = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    mailto(
      "Call back request",
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\n\n${data.get("question")}`
    );
    setCallbackSent(true);
  };

  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact Us" }]}
        title="Contact us."
        description="Support is open 24 hours a day, Monday to Friday. Email us, send a message or ask us to call you back."
      >
        <a href="mailto:support@fogm.com" className="btn btn--primary">
          Email support@fogm.com
        </a>
        <a href="#message" className="btn btn--ghost">
          Send a message
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Email</h3>
              <p>
                <a href="mailto:support@fogm.com">support@fogm.com</a>
              </p>
              <p>Account, funding, platform and partnership questions. 24 hours, Monday to Friday.</p>
            </div>
            <div className="contact-card">
              <h3>Call back</h3>
              <p>Prefer to talk it through?</p>
              <p>Leave your number and question and a member of our team will call you.</p>
              <a href="#callback">Request a call back</a>
            </div>
            <div className="contact-card">
              <h3>Have a complaint?</h3>
              <p>Use our complaints form and we will respond within 10-15 minutes.</p>
              <Link to="/complaints">Complaints</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="message">
        <div className="container">
          <div className="section-head">
            <h2>Send us a message</h2>
            <p>Fill in the form and press send. Your email app opens with the message addressed to support@fogm.com.</p>
          </div>
          <form className="site-form" onSubmit={onMessage}>
            <div className="two">
              <label>
                Full name *
                <input name="name" required />
              </label>
              <label>
                Email *
                <input name="email" type="email" required />
              </label>
            </div>
            <div className="two">
              <label>
                Phone (optional)
                <input name="phone" />
              </label>
              <label>
                Country of residence (optional)
                <input name="country" />
              </label>
            </div>
            <label>
              Topic
              <select name="topic" defaultValue="Opening an account">
                <option>Opening an account</option>
                <option>Deposits &amp; withdrawals</option>
                <option>Trading platforms (MT4 / MT5)</option>
                <option>Partnership / Introducing Broker</option>
                <option>Liquidity desk</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Message *
              <textarea name="message" required />
            </label>
            <button className="btn btn--primary" type="submit">Send message →</button>
            {sent === "message" && (
              <p className="form-ok">
                Your email app should now be open with your message. If nothing happened, email us directly at{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="section" id="callback">
        <div className="container split">
          <div>
            <div className="eyebrow">Request a call back</div>
            <h2>Have a question? We will call you.</h2>
            <p>
              Not sure about an account, a deposit or the platform? Tell us your name, your number and what
              you would like to know, and a member of our team will phone you back.
            </p>
            <ul className="checklist">
              <li><span><strong>Three fields</strong> Your name, your phone number and your question.</span></li>
              <li><span><strong>Include your country code</strong> For example +44 or +65, so we can reach you.</span></li>
              <li><span><strong>Support hours</strong> 24 hours a day, Monday to Friday.</span></li>
            </ul>
          </div>
          <form className="site-form" onSubmit={onCallback}>
            <h3>Request a call back</h3>
            <p>Fill in the three fields and press the button. Your email app opens with the request addressed to support@fogm.com.</p>
            <label>
              Full name *
              <input name="name" required />
            </label>
            <label>
              Phone number *
              <input name="phone" required />
            </label>
            <label>
              Your question *
              <textarea name="question" required />
            </label>
            <button className="btn btn--primary" type="submit">Request call back →</button>
            {callbackSent && (
              <p className="form-ok">
                Your email app should now be open with your request. If nothing happened, email us directly at{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <CtaBand
        title="Prefer to just get started?"
        text="Open an account and our onboarding team will guide you through."
        buttonText="Open Account"
        secondaryText="FAQs"
        secondaryHref="/faqs"
      />
    </>
  );
}
