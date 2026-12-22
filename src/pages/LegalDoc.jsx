import { useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Blocks from "../components/Blocks";
import NotFound from "./NotFound";
import { LEGAL_DOCS } from "../data/legal";

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function LegalDoc() {
  const { slug } = useParams();
  const doc = LEGAL_DOCS[slug];

  if (!doc) return <NotFound />;

  const toc = doc.body
    .filter((b) => b.h2)
    .map((b) => ({ id: b.id || slugify(b.h2), label: b.h2 }));

  const blocks = doc.body.map((b) => (b.h2 && !b.id ? { ...b, id: slugify(b.h2) } : b));

  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal", href: "/legal" }, { name: doc.name }]}
        title={`${doc.name}.`}
        description={doc.summary}
      />

      <section className="sec bg-b">
        <div className="wrap doc">
          <nav className="toc" aria-label="Sections">
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <article className="prose">
            <Blocks blocks={blocks} />
          </article>
        </div>
      </section>
    </>
  );
}
