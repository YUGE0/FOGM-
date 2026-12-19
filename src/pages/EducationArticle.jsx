import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Blocks from "../components/Blocks";
import NotFound from "./NotFound";
import { EDUCATION_ARTICLES } from "../data/education";

export default function EducationArticle() {
  const { slug } = useParams();
  const article = EDUCATION_ARTICLES[slug];

  if (!article) return <NotFound />;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Education Hub", href: "/education" }, { name: article.name }]}
        title={article.title}
        description={article.summary}
      />

      <section className="section">
        <div className="container prose">
          <Blocks blocks={article.body} />

          {article.related && (
            <div className="prose-related">
              <h2>Continue reading</h2>
              <ul>
                {article.related.map((r) => (
                  <li key={r}>
                    <Link to={`/education/${r}`}>{EDUCATION_ARTICLES[r].name} →</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
