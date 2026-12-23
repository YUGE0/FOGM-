import { useState } from "react";

export default function FaqList({ title, items, openFirst = false }) {
  const [open, setOpen] = useState(openFirst ? 0 : -1);

  return (
    <div>
      {title && (
        <div className="mt-10 mb-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#7ea0ff] first:mt-0">
          {title}
        </div>
      )}
      <div className="flex flex-col gap-2.5">
        {items.map((item, i) => (
          <div className={`faq-i overflow-hidden rounded-[22px] bg-[#0c1830] ${open === i ? "open" : ""}`} data-reveal key={item.q}>
            <button
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[17px] font-semibold text-[#eaf0ff]"
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{item.q}</span>
              <span className="pm grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-white/[0.06] text-[18px] transition-transform duration-300" aria-hidden="true">
                +
              </span>
            </button>
            <div className="faq-a">
              <div>
                <div className="px-6 pb-[22px] text-[15px] leading-[1.65] text-[#a3b3d1]">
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
