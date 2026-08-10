import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const pillars = [
  {
    title: "Our strategy",
    text: "FOGM aims for growth by providing the highest possible level of customer service — focusing resources on customer satisfaction and building collaborative relationships with stakeholders and associates.",
  },
  {
    title: "Our vision",
    text: "To be the financial service provider of choice: a market leader renowned for a customer-centric ideology, excellence in client service, compliance, commitment to staff and continuous process improvement.",
  },
  {
    title: "Our values",
    text: "We are passionate and determined in delivering a transparent and authentic trading experience. Prominent values at FOGM include innovation, integrity, teamwork, and respect for people and new ideas.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "About FOGM" }]}
        title="About FOGM"
        description="FastOne Global Markets LLC, incorporated in 2013, is a broker authorised and regulated by the Capital Markets Authority (CMA), offering retail and professional customers around the globe CFD trading and related services."
      />

      <section className="section">
        <div className="container split">
          <div className="split__img">
            <img src="/images/regulations.jpg" alt="FOGM offices" />
          </div>
          <div>
            <h2>FastOne Global Markets LLC</h2>
            <p>
              We are a leading financial intermediary with a significant presence in Europe, MENA
              and South East Asia, offering online trading solutions built on the central concept of
              long-term relationship building.
            </p>
            <p>
              FOGM started out in the Dubai Gold Exchange as the first recognised gold market
              maker over 20 years ago. In 2013, FOGM moved into CFDs, opening a Mauritian office
              regulated by the CMA — allowing traders to benefit from higher leverage without ESMA
              limitations.
            </p>
            <p>
              Our senior management has extensive CFD industry experience spanning over 25 years on
              aggregate, and this translates into our transparent, reliable and reputable service.
              We have IB partnerships all over the globe and work closely with them to understand
              their specific commercial needs.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="feature-grid">
            {pillars.map((p) => (
              <div className="feature-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Get started with FOGM"
        text="Open an account or become a partner today."
        buttonText="Open an Account"
      />
    </>
  );
}
