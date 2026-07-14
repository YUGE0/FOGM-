"use client";

import { useState } from "react";
import { Building2, Globe, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const regulations = [
  {
    icon: ShieldCheck,
    label: "Securities and Commodities Authority (SCA) - UAE",
  },
  {
    icon: Building2,
    label: "Financial Services Commission Mauritius",
  },
  {
    icon: Globe,
    label: "Financial Services Regulatory Authority Saint Lucia",
  },
] as const;

const faqs = [
  {
    question: "Difference from other brokers?",
    answer:
      "FOGM is built around infrastructure, execution discipline, and regulatory clarity. We prioritize long-term institutional relationships over volume-driven retail behavior.",
  },
  {
    question: "Profit & loss protections?",
    answer:
      "Client funds are held in segregated accounts with tier-1 custodians. Negative balance protection and transparent margin policies are applied across all regulated entities.",
  },
  {
    question: "Global jurisdictions?",
    answer:
      "FOGM operates through licensed entities in the UAE, Mauritius, and Saint Lucia — each client is onboarded to the regulated entity appropriate for their region.",
  },
];

export function RegulationsFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section-raised">
      <div className="section-shell flex w-full flex-col gap-14 lg:gap-48">
        <div className="w-full">
          <div className="text-center">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#6391f5] uppercase">
              Framework
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              FOGM Regulations
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748b]">
              Operating through licensed and regulated entities globally.
            </p>
          </div>

          <div className="mx-auto mt-10 w-full max-w-4xl p-3 sm:p-4">
            <div className="flex flex-col gap-2">
              {regulations.map(({ icon: Icon, label }, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={label}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-lg border px-5 py-4 text-left transition-[border-color,background-color] duration-200 outline-none",
                      isActive
                        ? "border-[#1e293b]/60 border-l-2 border-l-[#6391f5] bg-bg-elevated"
                        : "border-transparent bg-bg-card hover:border-[#1e293b]/60 hover:bg-bg-elevated"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 shrink-0",
                        isActive ? "text-[#6391f5]" : "text-[#6391f5]/70"
                      )}
                      strokeWidth={1.75}
                    />
                    <span
                      className={cn(
                        "text-[11px] font-semibold tracking-widest uppercase",
                        isActive ? "text-white" : "text-[#94a3b8]"
                      )}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid w-full gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div className="lg:pr-4">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Frequently Asked
              <br />
              <span className="text-[#6391f5]">Questions</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#64748b]">
              Detailed insights into our operational discipline and
              infrastructure.
            </p>
            <div className="mt-6 h-px w-12 bg-[#6391f5]/60" />
          </div>

          <div className="section-panel p-3 sm:p-4">
            <Accordion defaultValue={["item-0"]} className="flex flex-col gap-2">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="overflow-hidden rounded-lg border border-transparent bg-bg-card px-5 not-last:border-b-0 data-open:border-[#1e293b]/60 data-open:bg-bg-elevated"
                >
                  <AccordionTrigger className="py-4 text-[11px] font-semibold tracking-widest text-white uppercase hover:no-underline [&>svg]:text-[#64748b]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-[#64748b]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
