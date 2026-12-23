import { useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Blocks from "../components/Blocks";
import NotFound from "./NotFound";
import { LEGAL_DOCS } from "../data/legal";
import { wrap } from "../ui";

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

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={`${wrap} grid grid-cols-[240px_minmax(0,1fr)] items-start gap-14 max-[900px]:grid-cols-1`}>
          <nav className="sticky top-[110px] flex flex-col gap-1 text-[14px] max-[900px]:hidden" aria-label="Sections">
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="rounded-xl px-3 py-2 text-[#a3b3d1] hover:bg-white/[0.06] hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <article className="max-w-none text-[17px] leading-[1.75] text-[#c3cfe6]">
            <Blocks blocks={blocks} />
          </article>
        </div>
      </section>
    </>
  );
}
