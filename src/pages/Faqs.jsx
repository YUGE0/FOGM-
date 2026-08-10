import PageHero from "../components/PageHero";
import FaqList from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import { FAQ_GROUPS } from "../data/site";

export default function Faqs() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQs" }]}
        title="Frequently asked questions"
        description="Answers to the most common questions about accounts, funding, trading and margin."
      />

      <section className="section">
        <div className="container">
          {FAQ_GROUPS.map((g) => (
            <FaqList key={g.title} title={g.title} items={g.items} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Didn't find your answer?"
        text="Call us on +971 52 165 1531 or email support@fastoneglobalmarkets.com."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
