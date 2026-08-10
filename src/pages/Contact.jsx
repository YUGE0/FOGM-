import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const cards = [
  {
    title: "Visit us",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    body: (
      <p>
        Office #4, Clover Bay, Burj Khalifa Street,
        <br />
        Dubai, United Arab Emirates
      </p>
    ),
  },
  {
    title: "Email & phone",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 7l-10 6L2 7" />
      </svg>
    ),
    body: (
      <p>
        <a href="mailto:support@fastoneglobalmarkets.com">support@fastoneglobalmarkets.com</a>
        <br />
        <a href="tel:+971521651531">+971 52 165 1531</a>
      </p>
    ),
  },
  {
    title: "Support hours",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    body: (
      <p>
        24 hours, Monday to Friday.
        <br />
        Reach us via chat, phone or email.
      </p>
    ),
  },
];

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Contact Us" }]}
        title="Contact us"
        description="FastOne Global Markets LLC (Dubai, UAE) — we're here to help, around the clock."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {cards.map((c) => (
              <div className="contact-card" key={c.title}>
                <div className="feature-card__icon">{c.icon}</div>
                <h3>{c.title}</h3>
                {c.body}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer to just get started?"
        text="Open an account and our onboarding team will guide you through."
      />
    </>
  );
}
