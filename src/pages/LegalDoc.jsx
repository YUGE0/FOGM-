import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Blocks from "../components/Blocks";
import NotFound from "./NotFound";
import { LEGAL_DOCS } from "../data/legal";

export default function LegalDoc() {
  const { slug } = useParams();
  const doc = LEGAL_DOCS[slug];

  if (!doc) return <NotFound />;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal & Documents", href: "/legal" }, { name: doc.name }]}
        title={doc.name}
        description={doc.summary}
      />

      <section className="section">
        <div className={`container prose${slug === "privacy-policy" ? " prose--justify" : ""}`}>
          <Blocks blocks={doc.body} />
        </div>
      </section>

      {slug === "service-availability" && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <Link to="/contact" className="btn btn--primary">Contact Us</Link>
          </div>
        </section>
      )}

      <CtaBand
        title="Have a question about our policies?"
        text="Our support team is available around the clock, Monday to Friday."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
