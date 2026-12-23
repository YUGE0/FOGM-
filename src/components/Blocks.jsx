function linkify(text) {
  if (typeof text !== "string") return text;
  const parts = text.split(/([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi);
  return parts.map((part, i) =>
    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(part) ? (
      <a key={i} href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.h2)
          return (
            <h2
              key={i}
              id={b.id}
              data-reveal
              className="mt-14 text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white first:mt-0"
            >
              {b.h2}
            </h2>
          );
        if (b.h3)
          return (
            <h3 key={i} id={b.id} data-reveal className="mt-9 text-[20px] font-semibold tracking-[-0.02em] text-white">
              {b.h3}
            </h3>
          );
        if (b.p)
          return (
            <p key={i} data-reveal className="mt-4">
              {linkify(b.p)}
            </p>
          );
        if (b.note)
          return (
            <div
              key={i}
              data-reveal
              className="mt-6 rounded-[20px] border border-[rgba(126,160,255,0.22)] bg-[#0c1830] px-[22px] py-5 text-[15px]"
            >
              {typeof b.note === "string" ? linkify(b.note) : b.note}
            </div>
          );
        if (b.ul)
          return (
            <ul key={i} data-reveal className="mt-4 list-disc pl-[22px]">
              {b.ul.map((li, j) => {
                const sep = typeof li === "string" ? li.indexOf(" — ") : -1;
                return (
                  <li key={j} className="my-2 marker:text-[#7ea0ff]">
                    {sep > 0 ? (
                      <>
                        <strong className="text-white">{li.slice(0, sep)}</strong>
                        {li.slice(sep)}
                      </>
                    ) : (
                      li
                    )}
                  </li>
                );
              })}
            </ul>
          );
        if (b.ol)
          return (
            <ol key={i} data-reveal className="mt-4 list-decimal pl-[22px]">
              {b.ol.map((li, j) => (
                <li key={j} className="my-2 marker:text-[#7ea0ff]">
                  {li}
                </li>
              ))}
            </ol>
          );
        if (b.table)
          return (
            <div key={i} data-reveal className="mt-6 overflow-x-auto rounded-[22px] border border-white/[0.08] bg-[#08132a]">
              <table className="w-full border-collapse text-[15px]">
                <thead>
                  <tr>
                    {b.table.head.map((th, j) => (
                      <th key={j} className="border-b border-white/[0.08] px-4 py-3.5 text-left text-[13px] font-semibold uppercase tracking-[0.06em] text-[#7ea0ff]">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((td, k) => (
                        <td
                          key={k}
                          className={`border-b border-white/[0.08] px-4 py-3.5 text-left align-top leading-[1.5] ${k === 0 ? "whitespace-nowrap font-semibold text-white" : "text-[#b7c4de]"}`}
                        >
                          {td}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        return null;
      })}
    </>
  );
}
