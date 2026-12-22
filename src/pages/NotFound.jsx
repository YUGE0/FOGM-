import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="404" description="The page you're looking for doesn't exist.">
      <Link to="/" className="btn btn--primary btn-lg">
        Back to Home
      </Link>
    </PageHero>
  );
}
