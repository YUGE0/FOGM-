import { Link } from "react-router-dom";

export default function PageHero({ crumbs = [], title, description, watermark, children }) {
  const mark = watermark || crumbs[crumbs.length - 1]?.name || "";
  return (
    <section className="page-hero">
      <div className="page-hero__mark" aria-hidden="true">
        {mark}
      </div>
      <div className="container">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i}>
                {" · "}
                {c.href ? <Link to={c.href}>{c.name}</Link> : c.name}
              </span>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </section>
  );
}
