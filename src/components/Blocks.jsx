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

// Renders the structured content blocks used by data/education.js and data/legal.js.
export default function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.h2) return <h2 key={i} id={b.id}>{b.h2}</h2>;
        if (b.h3) return <h3 key={i} id={b.id}>{b.h3}</h3>;
        if (b.p) return <p key={i}>{linkify(b.p)}</p>;
        if (b.note) return <div key={i} className="note">{typeof b.note === "string" ? linkify(b.note) : b.note}</div>;
        if (b.ul)
          return (
            <ul key={i}>
              {b.ul.map((li, j) => {
                const sep = typeof li === "string" ? li.indexOf(" — ") : -1;
                return (
                  <li key={j}>
                    {sep > 0 ? (
                      <>
                        <strong>{li.slice(0, sep)}</strong>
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
            <ol key={i}>
              {b.ol.map((li, j) => (
                <li key={j}>{li}</li>
              ))}
            </ol>
          );
        if (b.table)
          return (
            <div key={i} className="tbl-wrap" style={{ marginTop: 24 }}>
              <table className="tbl">
                <thead>
                  <tr>
                    {b.table.head.map((th, j) => (
                      <th key={j}>{th}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((td, k) => (
                        <td key={k}>{td}</td>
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
