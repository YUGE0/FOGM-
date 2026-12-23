import { useLayoutEffect, useRef, useState } from "react";
import DotField from "./DotField";
import Btn from "./Btn";
import { LOGIN_URL, REGISTER_URL } from "../data/site";
import { cx } from "../ui";

function toneFrom(el) {
  if (!el) return "a";
  return el.dataset.tone || "a";
}

function Action({ href, variant, children }) {
  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
    return (
      <Btn href={href} variant={variant} size="lg" roll>
        {children}
      </Btn>
    );
  }
  return (
    <Btn to={href} variant={variant} size="lg" roll>
      {children}
    </Btn>
  );
}

export default function CtaBand({
  title = "Make your move.",
  text = "Open a Standard account from $10. Multiple asset classes on MT4 and MT5.",
  buttonText = "Open an Account",
  buttonHref = REGISTER_URL,
  secondaryText = "Log in",
  secondaryHref = LOGIN_URL,
}) {
  const ref = useRef(null);
  const [tone, setTone] = useState("a");

  useLayoutEffect(() => {
    setTone(toneFrom(ref.current?.previousElementSibling));
  }, []);

  const bg = tone === "b" ? "bg-[#08132a]" : tone === "c" ? "bg-[#040a17]" : "bg-[#0c1830]";

  return (
    <section ref={ref} data-tone={tone} className={cx("relative scroll-mt-[90px] px-6 pt-6 pb-12", bg)}>
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[40px] bg-[#1747e6] px-[clamp(36px,6vw,72px)] py-[clamp(36px,6vw,72px)] text-white [background-image:radial-gradient(600px_300px_at_90%_0%,rgba(126,160,255,0.45),transparent_70%)]">
        <DotField gap={24} a0={0.25} dot="#BFD0FF" hi="#FFFFFF" />
        <div className="relative z-[1]">
          <h2 className="m-0 text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">{title}</h2>
          {text && <p className="mt-3.5 max-w-[620px] text-[17px] leading-[1.6] text-[#e3eaff]">{text}</p>}
        </div>
        <div className="relative z-[1] flex flex-wrap gap-2.5">
          <Action href={buttonHref} variant="light">
            {buttonText}
          </Action>
          {secondaryHref && (
            <Action href={secondaryHref} variant="onBlue">
              {secondaryText}
            </Action>
          )}
        </div>
      </div>
    </section>
  );
}
