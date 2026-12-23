import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Blocks from "../components/Blocks";
import Btn from "../components/Btn";
import NotFound from "./NotFound";
import { EDUCATION_ARTICLES } from "../data/education";
import { REGISTER_URL } from "../data/site";
import { wrap } from "../ui";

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
        <Btn to="/contact" size="lg">Talk to an Expert</Btn>
        <Btn href={REGISTER_URL} variant="ghost" size="lg">Open Demo Account</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={`${wrap} grid grid-cols-[240px_minmax(0,1fr)] items-start gap-14 max-[900px]:grid-cols-1`}>
          <nav className="sticky top-[110px] flex flex-col gap-1 text-[14px] max-[900px]:hidden" aria-label="On this page">
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="rounded-xl px-3 py-2 text-[#a3b3d1] hover:bg-white/[0.06] hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <article className="max-w-none text-[17px] leading-[1.75] text-[#c3cfe6]">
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
