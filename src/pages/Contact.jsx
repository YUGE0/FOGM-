import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import MailForm from "../components/MailForm";

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact Us" }]}
        title="Contact us."
        description="Support is open 24 hours a day, Monday to Friday. Email us, send a message or ask us to call you back."
        contactCard={
          <div className="vcard glass ct-cb">
            <div className="eyebrow">Call back?</div>
            <h2>Want a call back?</h2>
            <p>Leave your number and your question, and a member of our team will ring you to talk it through.</p>
            <div className="acts" style={{ marginTop: 22 }}>
              <a href="#callback" className="btn btn--light btn-lg" data-fx>
                Request a call back →
              </a>
            </div>
          </div>
        }
      >
        <a href="mailto:support@fogm.com" className="btn btn--primary btn-lg" data-fx>
          Email support@fogm.com
        </a>
        <a href="#message" className="btn btn--ghost btn-lg" data-fx>
          Send a message
        </a>
      </PageHero>

      <section className="sec bg-b" id="message" style={{ paddingTop: 64 }}>
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="vcard">
              <div className="eyebrow" style={{ fontSize: 12 }}>Email</div>
              <a href="mailto:support@fogm.com" style={{ display: "block", fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 10, color: "#fff" }}>
                support@fogm.com
              </a>
              <p>Account, funding, platform and partnership questions. 24 hours, Monday to Friday.</p>
            </div>
            <div className="vcard">
              <div className="eyebrow" style={{ fontSize: 12 }}>Call back</div>
              <div style={{ fontSize: 18, fontWeight: 600, marginTop: 10, color: "#fff" }}>Prefer to talk it through?</div>
              <p>Leave your number and question and a member of our team will call you.</p>
              <div className="mt16">
                <a href="#callback" className="btn btn--ghost btn-sm" data-fx>
                  Request a call back
                </a>
              </div>
            </div>
            <div className="vcard navy">
              <div className="h3">Have a complaint?</div>
              <p>Use our complaints form and we will respond within 10-15 minutes.</p>
              <div className="mt16">
                <Link to="/complaints" className="btn btn--light btn-sm" data-fx>
                  Complaints
                </Link>
              </div>
            </div>
          </div>
          <MailForm
            id="contact-form"
            title="Send us a message"
            intro={
              <>
                Fill in the form and press send. Your email app opens with the message addressed to{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </>
            }
            mailto="support@fogm.com"
            subject="Website enquiry"
            submitLabel="Send message →"
            success={
              <>
                Your email app should now be open with your message. If nothing happened, email us directly at{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </>
            }
            fields={[
              { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
              { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true, error: "Enter a valid email address." },
              { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel", half: true },
              { name: "country", label: "Country of residence", optional: true, autoComplete: "country-name", half: true },
              {
                name: "topic",
                label: "Topic",
                type: "select",
                defaultValue: "Opening an account",
                options: [
                  "Opening an account",
                  "Deposits & withdrawals",
                  "Trading platforms (MT4 / MT5)",
                  "Partnership / Introducing Broker",
                  "Liquidity desk",
                  "Other",
                ],
              },
              { name: "message", label: "Message", type: "textarea", required: true, error: "Please write a message." },
            ]}
          />
        </div>
      </section>

      <section className="sec bg-a" id="callback">
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div>
            <div className="eyebrow">Request a call back</div>
            <h2 className="h2">Have a question? We will call you.</h2>
            <p className="lead">
              Not sure about an account, a deposit or the platform? Tell us your name, your number and
              what you would like to know, and a member of our team will phone you back.
            </p>
            <div style={{ marginTop: 24 }}>
              <div className="tick"><span className="ic">✓</span><div><b>Three fields</b><span>Your name, your phone number and your question.</span></div></div>
              <div className="tick"><span className="ic">✓</span><div><b>Include your country code</b><span>For example +44 or +65, so we can reach you.</span></div></div>
              <div className="tick"><span className="ic">✓</span><div><b>Support hours</b><span>24 hours a day, Monday to Friday.</span></div></div>
            </div>
          </div>
          <MailForm
            id="callback-form"
            title="Request a call back"
            intro={
              <>
                Fill in the three fields and press the button. Your email app opens with the request addressed to{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </>
            }
            mailto="support@fogm.com"
            subject="Call back request"
            submitLabel="Request call back →"
            success={
              <>
                Your email app should now be open with your request. If nothing happened, email us directly at{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </>
            }
            fields={[
              { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
              { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", inputMode: "tel", half: true, error: "Enter the number we should call." },
              { name: "message", label: "Your question", type: "textarea", required: true, error: "Please tell us what you would like to ask." },
            ]}
          />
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
