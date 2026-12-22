import { useState } from "react";

export default function FaqList({ title, items, openFirst = false }) {
  const [open, setOpen] = useState(openFirst ? 0 : -1);

  return (
    <div>
      {title && <div className="faq-h">{title}</div>}
      <div className="faq">
        {items.map((item, i) => (
          <div className={`faq-i ${open === i ? "open" : ""}`} key={item.q}>
            <button
              className="faq-q"
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{item.q}</span>
              <span className="pm" aria-hidden="true">
                +
              </span>
            </button>
            <div className="faq-a">
              <div>
                <div className="in">
                  {typeof item.a === "string" ? <p>{item.a}</p> : item.a}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
