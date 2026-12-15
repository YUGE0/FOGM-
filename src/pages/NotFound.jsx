import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", paddingBlock: 140 }}>
      <div className="container">
        <h1 style={{ fontSize: "3rem", marginBottom: 12 }}>404</h1>
        <p style={{ marginBottom: 28 }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn--primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
