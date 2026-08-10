// Renders the structured content blocks used by data/education.js and data/legal.js.
export default function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.h2) return <h2 key={i}>{b.h2}</h2>;
        if (b.h3) return <h3 key={i}>{b.h3}</h3>;
        if (b.p) return <p key={i}>{b.p}</p>;
        if (b.ul)
          return (
            <ul key={i}>
              {b.ul.map((li, j) => (
                <li key={j}>{li}</li>
              ))}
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
            <div key={i} className="prose-table-wrap">
              <table>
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
