import PageHero from "../components/PageHero";
import Btn from "../components/Btn";

export default function NotFound() {
  return (
    <PageHero title="404" description="The page you're looking for doesn't exist.">
      <Btn to="/" size="lg">
        Back to Home
      </Btn>
    </PageHero>
  );
}
