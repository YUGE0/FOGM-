import PageHero from "../components/PageHero";
import MailForm from "../components/MailForm";
import Btn from "../components/Btn";
import { card, cardNavy, cardP, cx, eyebrow, grid2, h3, wrap } from "../ui";

export default function Complaints() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal", href: "/legal" }, { name: "Complaints" }]}
        title="Complaints."
        description="If you have any complaint, tell us using the form below. We will respond to your complaints within 1 day."
      />

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 pt-16 pb-24" data-tone="b">
        <div className={cx(wrap, grid2, "items-start")}>
          <div className="flex flex-col gap-3">
            <div className={card}>
              <div className={cx(eyebrow, "mb-0 text-[12px]")}>Fastone Markets Limited</div>
              <div className="mt-2.5 text-[18px] font-semibold text-white">Address information</div>
              <p className={cardP}>PKF CORPORATE SERVICES LTD, 1st floor, Meridian Place, Choc Estate, Castries, Saint Lucia.</p>
            </div>
            <div className={card}>
              <div className={cx(eyebrow, "mb-0 text-[12px]")}>Mail</div>
              <a href="mailto:admin@fastonemarkets.com" className="mt-2.5 block text-[20px] font-semibold text-white">
                admin@fastonemarkets.com
              </a>
            </div>
            <div className={cardNavy}>
              <div className={h3}>General questions?</div>
              <p className={cx(cardP, "text-[#c3cfe6]")}>For anything that isn't a complaint, our support team is at support@fogm.com.</p>
              <div className="mt-4">
                <Btn to="/contact" variant="light" size="sm">Contact Us</Btn>
              </div>
            </div>
          </div>
          <MailForm
            id="complaint-form"
            title="Submit a complaint"
            intro="If you have any complaint, please fill in the form below. We will respond to your complaints within 1 day."
            mailto="admin@fastonemarkets.com"
            subject="Complaint"
            submitLabel="Send"
            success={
              <>
                Your email app should now be open with your complaint. If nothing happened, email us directly at{" "}
                <a href="mailto:admin@fastonemarkets.com">admin@fastonemarkets.com</a>.
              </>
            }
            fields={[
              { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
              { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true, error: "Enter a valid email address." },
              { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel", half: true },
              { name: "account", label: "Trading account number", optional: true, half: true },
              { name: "message", label: "Your complaint", type: "textarea", required: true, error: "Please write a message." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
