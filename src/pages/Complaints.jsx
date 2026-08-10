import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const steps = [
  {
    title: "1. Contact us",
    text: "Raise your complaint with our support team by email or phone. Include your account number, the date of the issue, and a clear description of what happened.",
  },
  {
    title: "2. Acknowledgement",
    text: "We will acknowledge your complaint promptly and investigate it fairly, in accordance with our regulatory obligations as a CMA-regulated broker.",
  },
  {
    title: "3. Resolution",
    text: "We aim to resolve complaints as quickly as possible and will keep you informed of progress and the outcome of our investigation.",
  },
];

export default function Complaints() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Complaints" }]}
        title="Complaints"
        description="If you are unhappy with any aspect of our service, we want to hear about it. Complaints are handled promptly, fairly and in accordance with our regulatory obligations."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Our complaints process</h2>
          </div>
          <div className="feature-grid">
            {steps.map((s) => (
              <div key={s.title} className="feature-card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FastOne Global Markets LLC (Dubai, UAE)</span>
            <h2>Where to send your complaint</h2>
          </div>
          <div className="contact-grid" style={{ maxWidth: 900, marginInline: "auto" }}>
            <div className="contact-card">
              <h3>Email</h3>
              <p>
                <a href="mailto:support@fastoneglobalmarkets.com">support@fastoneglobalmarkets.com</a>
              </p>
              <p>Mark the subject line "Complaint" so we can prioritise it.</p>
            </div>
            <div className="contact-card">
              <h3>Phone</h3>
              <p>
                <a href="tel:+971521651531">+971 52 165 1531</a>
              </p>
              <p>Support is available 24 hours, Monday to Friday.</p>
            </div>
            <div className="contact-card">
              <h3>Registered office</h3>
              <p>
                Office #4, Clover Bay, Burj Khalifa Street,
                <br />
                Dubai, United Arab Emirates
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer to talk it through first?"
        text="Our support team can often resolve issues on the spot."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
