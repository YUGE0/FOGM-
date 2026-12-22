import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import MailForm from "../components/MailForm";

export default function Complaints() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal", href: "/legal" }, { name: "Complaints" }]}
        title="Complaints."
        description="If you have any complaint, tell us using the form below. We will respond to your complaints within 1 day."
      />

      <section className="sec bg-b" style={{ paddingTop: 64 }}>
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="vcard">
              <div className="eyebrow" style={{ fontSize: 12 }}>Fastone Markets Limited</div>
              <div style={{ fontSize: 18, fontWeight: 600, marginTop: 10, color: "#fff" }}>Address information</div>
              <p>PKF CORPORATE SERVICES LTD, 1st floor, Meridian Place, Choc Estate, Castries, Saint Lucia.</p>
            </div>
            <div className="vcard">
              <div className="eyebrow" style={{ fontSize: 12 }}>Mail</div>
              <a href="mailto:admin@fastonemarkets.com" style={{ display: "block", fontSize: 20, fontWeight: 600, marginTop: 10, color: "#fff" }}>
                admin@fastonemarkets.com
              </a>
            </div>
            <div className="vcard navy">
              <div className="h3">General questions?</div>
              <p>For anything that isn't a complaint, our support team is at support@fogm.com.</p>
              <div className="mt16">
                <Link to="/contact" className="btn btn--light btn-sm" data-fx>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
          <MailForm
            id="complaint-form"
            title="Submit a complaint"
            intro="If you have any complaint, please fill in the form below. We will respond to your complaints within 1 day."
            mailto="admin@fastonemarkets.com"
            subject="Complaint"
            submitLabel="Send"
            success={
              <>
                Your email app should now be open with your complaint. If nothing happened, email us directly at{" "}
                <a href="mailto:admin@fastonemarkets.com">admin@fastonemarkets.com</a>.
              </>
            }
            fields={[
              { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
              { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true, error: "Enter a valid email address." },
              { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel", half: true },
              { name: "account", label: "Trading account number", optional: true, half: true },
              { name: "message", label: "Your complaint", type: "textarea", required: true, error: "Please write a message." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
