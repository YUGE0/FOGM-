import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import FaqList from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import { FAQ_GROUPS } from "../data/site";

export default function Faqs() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQs" }]}
        title="Frequently asked questions."
        description="Answers about onboarding, client funds, fees and support, plus complaints and risk disclosures."
      >
        <Link to="/contact" className="btn btn--primary">
          Contact Us
        </Link>
        <Link to="/legal" className="btn btn--ghost">
          Legal &amp; Documents
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          {FAQ_GROUPS.map((g) => (
            <FaqList key={g.title} title={g.title} items={g.items} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Didn't find your answer?"
        text="Email us at support@fogm.com or send a message from our Contact Us page."
        buttonText="Contact Us"
        buttonHref="/contact"
        secondaryText="Email us"
        secondaryHref="mailto:support@fogm.com"
      />
    </>
  );
}
