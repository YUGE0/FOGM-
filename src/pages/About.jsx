import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const pillars = [
  {
    title: "Our Strategy",
    text: "FastOne Global Markets LLC drives sustainable growth by delivering high-touch client support, compliant introducing workflows, and tailored commercial solutions for regional and international partners. We focus our resources on customer satisfaction, operational excellence, and long-term collaboration across our global network.",
  },
  {
    title: "Our Vision",
    text: "To be the financial services provider and introducing desk of choice: a recognized market leader celebrated for a customer-centric ideology, seamless platform access, regulatory compliance, and continuous operational innovation.",
  },
  {
    title: "Our Values",
    text: "We are committed to providing a transparent, authentic, and reliable trading ecosystem. Our core values center on integrity, operational innovation, teamwork, and total transparency across our client and partner relationships.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "About FOGM" }]}
        title="About FastOne Global Markets LLC"
        description="FastOne Global Markets LLC is a recently established financial intermediary regulated by the Capital Market Authority (CMA) as a promoting and introducing entity. While our UAE entity represents the newest milestone in our expansion, we operate as part of an established global financial group whose journey began in 2013."
      />

      <section className="section">
        <div className="container split">
          <div className="split__img">
            <img src="/images/regulations.jpg" alt="FOGM offices" />
          </div>
          <div>
            <h2>Our Group Heritage & Legacy</h2>
            <p>
              Building on over a decade of international experience, our group has maintained a
              continuous global presence since 2013 across key financial hubs in Europe, the MENA
              region, and Southeast Asia. We deliver transparent, low-latency online trading and
              introducing broker solutions built on long-term relationships, regulatory integrity,
              and institutional execution.
            </p>
            <p>
              Our group’s roots run deep in regional derivatives markets, originating in the Dubai
              Gold & Commodities Exchange environment over two decades ago. In 2013, the group
              expanded into global multi-asset derivative markets, establishing international
              regulated operations to provide retail and institutional clients with flexible access
              to currencies, precious metals, energy, global indices, and futures.
            </p>
            <p>
              Our senior executive team brings over 25 years of combined industry expertise across
              front-to-back brokerage operations, risk management, and regulatory compliance. We
              leverage this deep experience to foster strong, transparent relationships with
              Introducing Brokers (IBs), Master IBs, and institutional referral partners worldwide.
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
