import { Link } from "react-router-dom";
import { OPTIONS } from "./content";
import "./options.css";

export default function Picker() {
  return (
    <div className="ro opt-public">
      <main className="ro-picker">
        <div className="ro-wrap">
          <p className="ro-kicker">Redesign options</p>
          <h1>Five ways to present FOGM.</h1>
          <p className="ro-lede">
            Same content and the same blue, black and white theme. Each option follows a different
            site. Open one, then use the pages inside it.
          </p>
          <div className="ro-picker__grid">
            {OPTIONS.map((item, i) => (
              <Link key={item.id} to={`/options/${item.id}`} className="ro-picker__card">
                <span>0{i + 1}</span>
                <h2>{item.name}</h2>
                <p>{item.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
