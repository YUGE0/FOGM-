import PageHero from "../components/PageHero";
import FaqList from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import { FAQ_DISCLOSURES, FAQ_GROUPS } from "../data/site";

export default function Faqs() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQs" }]}
        title="Frequently asked questions"
        description="Answers about regulation, onboarding, client funds, fees and support, plus licensing and risk disclosures."
      />

      <section className="section">
        <div className="container">
          {FAQ_GROUPS.map((g) => (
            <FaqList key={g.title} title={g.title} items={g.items} />
          ))}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container prose">
          <h2>Regulatory disclosures &amp; risk warnings</h2>
          {FAQ_DISCLOSURES.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Didn't find your answer?"
        text="Call us on +971 52 165 1531 or email Support@fogm.com."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
