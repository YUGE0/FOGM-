import { Link } from "react-router-dom";
import CandleField from "./CandleField";
import { cx, wrap } from "../ui";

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
    <section
      className={cx(
        "relative overflow-hidden bg-[#040a17] px-6 pt-[168px] before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-[radial-gradient(900px_520px_at_78%_20%,rgba(23,71,230,0.38),transparent_62%)]",
        image ? "pb-[110px]" : "pb-[88px]"
      )}
    >
      {image ? (
        <>
          <img
            className="absolute inset-0 h-full w-full object-cover [filter:saturate(0.7)_contrast(1.08)_brightness(0.6)]"
            src={image}
            alt=""
            style={imageFilter ? { filter: imageFilter } : undefined}
          />
          <div className="pointer-events-none absolute inset-0 bg-[#1747e6] opacity-[0.28] mix-blend-color" />
        </>
      ) : (
        <CandleField bg="#040A17" />
      )}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(4,10,23,0.95)_0%,rgba(4,10,23,0.6)_50%,rgba(4,10,23,0.25)_100%)]" />
      <div className={cx(wrap, "relative z-[2]", contactCard && "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-14 max-[899px]:grid-cols-1 max-[899px]:gap-9")}>
        {contactCard ? (
          <>
            <div className="max-[899px]:order-1 min-[900px]:order-2">
              <Crumbs crumbs={crumbs} />
              <h1 className="mt-[18px] max-w-[900px] text-[clamp(40px,5.6vw,72px)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">{title}</h1>
              {description && <p className="mt-5 max-w-[640px] text-[19px] leading-[1.6] text-[#c3cfe6]">{description}</p>}
              {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
            </div>
            {contactCard}
          </>
        ) : (
          <>
            <Crumbs crumbs={crumbs} />
            <h1 className="mt-[18px] max-w-[900px] text-[clamp(40px,5.6vw,72px)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">{title}</h1>
            {description && <p className="mt-5 max-w-[640px] text-[19px] leading-[1.6] text-[#c3cfe6]">{description}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </>
        )}
      </div>
    </section>
  );
}

function Crumbs({ crumbs }) {
  if (!crumbs.length) return null;
  return (
    <nav className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#7ea0ff]" aria-label="Breadcrumb">
      <Link to="/" className="text-[#9fb2d6] hover:text-white">Home</Link>
      {crumbs.map((c, i) => (
        <span key={i}>
          {" / "}
          {c.href ? <Link to={c.href} className="text-[#9fb2d6] hover:text-white">{c.name}</Link> : c.name}
        </span>
      ))}
    </nav>
  );
}
