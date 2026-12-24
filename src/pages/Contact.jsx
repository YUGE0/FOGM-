import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import MailForm from "../components/MailForm";
import Btn from "../components/Btn";
import { card, cardGlass, cardNavy, cardP, cx, eyebrow, grid2, h2, h3, lead, wrap } from "../ui";

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact Us" }]}
        title="Contact us."
        description="Support is open 24 hours a day, Monday to Friday. Email us, send a message or ask us to call you back."
        contactCard={
          <div className={cx(cardGlass, "order-1 rounded-[32px] p-8 max-[899px]:order-2")}>
            <div className={eyebrow}>Call back?</div>
            <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">Want a call back?</h2>
            <p className="mt-3.5 text-[17px] leading-[1.6] text-[#c3cfe6]">Leave your number and we will call you back.</p>
            <div className="mt-[22px] flex flex-wrap gap-3">
              <Btn href="#callback" variant="light" size="lg">Request a call back →</Btn>
            </div>
          </div>
        }
      >
        <Btn href="mailto:support@fogm.com" size="lg">Email support@fogm.com</Btn>
        <Btn href="#message" variant="ghost" size="lg">Send a message</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 pt-16 pb-24" data-tone="b" id="message">
        <div className={cx(wrap, grid2, "items-start")}>
          <div className="flex flex-col gap-3">
            <div className={card}>
              <div className={cx(eyebrow, "mb-0 text-[12px]")}>Email</div>
              <a href="mailto:support@fogm.com" className="mt-2.5 block text-[24px] font-semibold tracking-[-0.02em] text-white">
                support@fogm.com
              </a>
              <p className={cardP}>Account, funding, platform and partnership questions. 24 hours, Monday to Friday.</p>
            </div>
            <div className={card}>
              <div className={cx(eyebrow, "mb-0 text-[12px]")}>Call back</div>
              <div className="mt-2.5 text-[18px] font-semibold text-white">Prefer to talk it through?</div>
              <p className={cardP}>Leave your number and we will call you.</p>
              <div className="mt-4">
                <Btn href="#callback" variant="ghost" size="sm">Request a call back</Btn>
              </div>
            </div>
            <div className={cardNavy}>
              <div className={h3}>Have a complaint?</div>
              <p className={cx(cardP, "text-[#c3cfe6]")}>Use our complaints form and we will respond within 10-15 minutes.</p>
              <div className="mt-4">
                <Btn to="/complaints" variant="light" size="sm">Complaints</Btn>
              </div>
            </div>
          </div>
          <MailForm
            id="contact-form"
            title="Send us a message"
            intro="Fill in the form and press send. Your message goes to our support team."
            endpoint="/api/fogm-com/contact"
            submitLabel="Send message →"
            success={
              <>
                Thank you. Your message has been sent. If you need to follow up, email us at{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </>
            }
            fields={[
              { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
              { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true, error: "Enter a valid email address." },
              { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel", half: true },
              { name: "country", label: "Country of residence", optional: true, autoComplete: "country-name", half: true },
              {
                name: "topic",
                label: "Topic",
                type: "select",
                defaultValue: "Opening an account",
                options: [
                  "Opening an account",
                  "Deposits & withdrawals",
                  "Trading platforms (MT4 / MT5)",
                  "Partnership / Introducing Broker",
                  "Liquidity desk",
                  "Other",
                ],
              },
              { name: "message", label: "Message", type: "textarea", required: true, error: "Please write a message." },
            ]}
          />
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a" id="callback">
        <div className={cx(wrap, grid2, "items-start")}>
          <div>
            <div className={eyebrow} data-reveal>Request a call back</div>
            <h2 className={h2} data-reveal>Have a question? We will call you.</h2>
            <p className={lead} data-reveal>
              Tell us how to reach you. We will phone you back.
            </p>
            <div className="mt-6">
              {[
                ["What we need", "Name, number, country and topic."],
                ["Country code", "Include +971, +44 or similar."],
                ["Support hours", "24 hours, Monday to Friday."],
              ].map(([title, text]) => (
                <div className="flex gap-4 border-b border-white/[0.07] py-[18px] last:border-b-0" key={title}>
                  <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[10px] bg-[rgba(23,71,230,0.16)] text-[14px] font-bold text-[#7ea0ff]">✓</span>
                  <div>
                    <b className="block text-[16px] text-white">{title}</b>
                    <span className="mt-1 block text-[14px] leading-[1.55] text-[#a3b3d1]">{text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <MailForm
            id="callback-form"
            title="Request a call back"
            intro="We will call you back."
            endpoint="/api/fogm-com/callback"
            submitLabel="Request call back →"
            success={
              <>
                Thank you. Your call back request has been sent. If you need to follow up, email us at{" "}
                <a href="mailto:support@fogm.com">support@fogm.com</a>.
              </>
            }
            fields={[
              { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
              { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", inputMode: "tel", half: true, error: "Enter the number we should call." },
              { name: "country", label: "Country", required: true, autoComplete: "country-name", half: true, error: "Enter your country." },
              {
                name: "topic",
                label: "Topic",
                type: "select",
                required: true,
                defaultValue: "Opening an account",
                half: true,
                options: [
                  "Opening an account",
                  "Deposits & withdrawals",
                  "Trading platforms (MT4 / MT5)",
                  "Partnership / Introducing Broker",
                  "Liquidity desk",
                  "Other",
                ],
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Prefer to just get started?"
        text="Open an account and our onboarding team will guide you through."
        buttonText="Open Account"
        secondaryText="FAQs"
        secondaryHref="/faqs"
      />
    </>
  );
}
