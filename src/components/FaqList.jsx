export default function FaqList({ title, items }) {
  return (
    <div className="faq-group">
      {title && <h2>{title}</h2>}
      {items.map((item, i) => (
        <details className="faq-item" key={i}>
          <summary>{item.q}</summary>
          <div className="faq-body">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
