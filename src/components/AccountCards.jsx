import { ACCOUNTS, REGISTER_URL } from "../data/site";
import Roll from "./Roll";

const BADGES = {
  standard: { label: "Most flexible" },
  "raw-spread": { label: "Most popular", style: { background: "rgba(14,159,110,.14)", color: "#5EE0A8" } },
  zero: { label: "0.0 spreads", style: { background: "rgba(255,255,255,.12)", color: "#fff" }, navy: true, btn: "btn--light" },
};

const BTN = {
  standard: "btn--primary",
  "raw-spread": "btn--navy",
  zero: "btn--light",
};

export default function AccountCards() {
  return (
    <div className="grid g3" style={{ alignItems: "stretch" }}>
      {ACCOUNTS.map((acc) => {
        const badge = BADGES[acc.id] || {};
        return (
          <div
            key={acc.id}
            className={`vcard ${badge.navy ? "navy" : ""}`}
            style={{ display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}
          >
            {acc.featured && (
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 4, background: "linear-gradient(90deg,#7EA0FF,#1747E6)" }} />
            )}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
              <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-0.02em" }}>{acc.name} Account</div>
              {badge.label && (
                <span className="badge" style={badge.style}>
                  {badge.label}
                </span>
              )}
            </div>
            <p style={{ color: badge.navy ? "#c3cfe6" : "#C3CFE6", fontWeight: 500 }}>{acc.tagline}</p>
            <div style={{ marginTop: 18, display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-0.04em", color: "#fff" }}>{acc.deposit}</span>
              <span style={{ color: badge.navy ? "#B7C4DE" : "#A3B3D1", fontSize: 14 }}>{acc.depositLabel}</span>
            </div>
            <div style={{ margin: "16px 0 18px" }}>
              <div className="spec"><span>Leverage</span><span>{acc.leverage}</span></div>
              <div className="spec"><span>Commission</span><span>{acc.commission}</span></div>
              <div className="spec"><span>Spreads</span><span>{acc.spread}</span></div>
              <div className="spec"><span>Gold spread</span><span>{acc.goldSpread}</span></div>
              <div className="spec"><span>Minimum trade size</span><span>{acc.tradeSize}</span></div>
              <div className="spec"><span>Platform</span><span>{acc.platform}</span></div>
            </div>
            <div style={{ marginTop: "auto" }}>
              <a className={`btn ${BTN[acc.id] || "btn--primary"} btn--block btn-sm`} href={REGISTER_URL} data-fx target="_blank" rel="noopener noreferrer">
                <Roll>Open {acc.name} Account</Roll>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
