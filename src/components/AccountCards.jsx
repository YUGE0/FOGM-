import { ACCOUNTS, REGISTER_URL } from "../data/site";

export default function AccountCards() {
  return (
    <div className="account-grid">
      {ACCOUNTS.map((acc) => (
        <div key={acc.id} className={`account-card ${acc.featured ? "account-card--featured" : ""}`}>
          {acc.featured && <span className="account-card__flag">Most popular</span>}
          <h3>{acc.name} Account</h3>
          <p className="account-card__tag">{acc.tagline}</p>
          <div className="account-card__price">
            {acc.deposit} <span>{acc.depositLabel}</span>
          </div>
          <ul>
            {acc.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <a href={REGISTER_URL} className={`btn ${acc.featured ? "btn--primary" : "btn--ghost"}`}>
            Open {acc.name} Account
          </a>
        </div>
      ))}
    </div>
  );
}
