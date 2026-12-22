import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Blocks from "../components/Blocks";
import NotFound from "./NotFound";
import { EDUCATION_ARTICLES } from "../data/education";
import { REGISTER_URL } from "../data/site";

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function EducationArticle() {
  const { slug } = useParams();
  if (slug === "position-trading") return <Navigate to="/education/trading-strategies-101#position" replace />;
  if (slug === "trend-trading") return <Navigate to="/education/trading-strategies-101#trend" replace />;
  const article = EDUCATION_ARTICLES[slug];

  if (!article) return <NotFound />;

  const toc = (article.toc || article.body.filter((b) => b.h2).map((b) => ({ id: b.id || slugify(b.h2), label: b.h2 })));
  const blocks = article.body.map((b) => (b.h2 && !b.id ? { ...b, id: slugify(b.h2) } : b));

  return (
    <>
      <PageHero
        crumbs={[{ name: "Education", href: "/education" }, { name: article.name }]}
        title={article.title}
        description={article.summary}
      >
        <Link to="/contact" className="btn btn--primary btn-lg" data-fx>
          Talk to an Expert
        </Link>
        <a href={REGISTER_URL} className="btn btn--ghost btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open Demo Account
        </a>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap doc">
          <nav className="toc" aria-label="On this page">
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <article className="prose">
            <Blocks
              blocks={blocks.map((b) => {
                if (b.note === "calculator") {
                  return {
                    note: (
                      <>
                        Try it yourself: the <Link to="/#calculator">margin calculator</Link> shows the margin, position value and cost of a trade before you place it.
                      </>
                    ),
                  };
                }
                if (b.note === "risk-guide") {
                  return {
                    note: (
                      <>
                        Whatever strategy you choose, leverage magnifies both gains and losses. Read <Link to="/education/risk-guide">Your Risk Guide</Link> before you trade.
                      </>
                    ),
                  };
                }
                return b;
              })}
            />
          </article>
        </div>
      </section>

      <CtaBand
        title="Want to learn more about these basics in detail?"
        text="Our team is happy to walk you through anything covered in this guide."
        buttonText="Talk to an Expert"
        buttonHref="/contact"
        secondaryText="Education Hub"
        secondaryHref="/education"
      />
    </>
  );
}
