import { Link } from "react-router-dom";
import CandleField from "./CandleField";

export default function PageHero({
  crumbs = [],
  title,
  description,
  image,
  imageFilter,
  contactCard,
  children,
}) {
  return (
    <section className={`page-hero${image ? " page-hero--photo" : ""}${contactCard ? " page-hero--contact" : ""}`}>
      {image ? (
        <>
          <img
            className="page-hero__photo"
            src={image}
            alt=""
            style={imageFilter ? { filter: imageFilter } : undefined}
          />
          <div className="page-hero__tint" />
        </>
      ) : (
        <CandleField bg="#040A17" />
      )}
      <div className="page-hero__shade" />
      <div className={`wrap${contactCard ? " ct-hero" : ""}`}>
        {contactCard ? (
          <>
            <div className="ct-title">
              <Crumbs crumbs={crumbs} />
              <h1>{title}</h1>
              {description && <p>{description}</p>}
              {children && <div className="acts">{children}</div>}
            </div>
            {contactCard}
          </>
        ) : (
          <>
            <Crumbs crumbs={crumbs} />
            <h1>{title}</h1>
            {description && <p>{description}</p>}
            {children && <div className="acts">{children}</div>}
          </>
        )}
      </div>
    </section>
  );
}

function Crumbs({ crumbs }) {
  if (!crumbs.length) return null;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {crumbs.map((c, i) => (
        <span key={i}>
          {" / "}
          {c.href ? <Link to={c.href}>{c.name}</Link> : c.name}
        </span>
      ))}
    </nav>
  );
}
