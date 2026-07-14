"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEFAULT_ACTIVE = 1;
const CARD_HEIGHT = "h-[420px] lg:h-[460px]";

const plans = [
  {
    tier: "Tier 01",
    name: "Standard",
    features: [
      "Spreads from 1.0 pips",
      "Zero Commission",
      "$100 Minimum Deposit",
    ],
    cta: "Select Tier",
    featured: false,
  },
  {
    tier: "Tier 02",
    name: "Gold Account",
    features: [
      "Raw Spreads from 0.0 pips",
      "$3.50 Commission per side",
      "$1,000 Minimum Deposit",
      "Priority Support Access",
    ],
    cta: "Open Gold Account",
    featured: true,
  },
  {
    tier: "Tier 03",
    name: "Zero Spread",
    features: [
      "Fixed 0.0 Spreads",
      "Institutional Markups",
      "$5,000 Minimum Deposit",
    ],
    cta: "Select Tier",
    featured: false,
  },
] as const;

function AccountCard({
  plan,
  isActive,
  onActivate,
}: {
  plan: (typeof plans)[number];
  isActive: boolean;
  onActivate: () => void;
}) {
  return (
    <div
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={0}
      className="-mx-2 px-2 outline-none"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border p-6 transition-[border-color,background-color,box-shadow] duration-300 ease-out",
          CARD_HEIGHT,
          isActive
            ? plan.featured
              ? "border-[#6391f5]/50 bg-bg-elevated shadow-[0_0_0_1px_rgba(99,145,245,0.15),0_8px_32px_rgba(99,145,245,0.08)]"
              : "border-[#1e293b]/60 bg-bg-card"
            : "cursor-pointer border-[#1e293b]/50 bg-bg-muted hover:border-[#334155] hover:bg-bg-card"
        )}
      >
      {plan.featured && (
        <Badge
          className={cn(
            "absolute top-4 right-4 rounded-md border border-[#6391f5]/30 bg-bg-inset px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-[#6391f5] uppercase transition-opacity duration-200",
            isActive ? "opacity-100" : "opacity-0"
          )}
        >
          Most Popular
        </Badge>
      )}

      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center px-6 transition-opacity duration-200",
          isActive ? "pointer-events-none opacity-0" : "opacity-100"
        )}
      >
        <h3 className="text-xl font-bold text-white">{plan.name}</h3>
      </div>

      <div
        className={cn(
          "flex h-full flex-col transition-opacity duration-200",
          isActive ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <p className="text-[10px] font-semibold tracking-[0.14em] text-[#6391f5] uppercase">
          {plan.tier}
        </p>
        <h3 className="mt-1 text-2xl font-bold text-white">{plan.name}</h3>

        <ul className="mt-6 flex flex-1 flex-col gap-3.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#6391f5]/15">
                <Check className="h-2.5 w-2.5 text-[#6391f5]" strokeWidth={3} />
              </span>
              <span className="text-[#94a3b8]">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          variant={plan.featured ? "default" : "outline"}
          className={cn(
            "mt-6 h-11 w-full shrink-0 rounded-lg text-xs font-semibold tracking-wider uppercase",
            plan.featured
              ? "border-0 bg-[#6391f5] text-white shadow-[0_8px_24px_rgba(99,145,245,0.3)] hover:bg-[#5280e8]"
              : "border-[#334155] bg-transparent text-white hover:bg-[#1e293b]/50 hover:text-white"
          )}
        >
          {plan.cta}
        </Button>
      </div>
      </div>
    </div>
  );
}

export function AccountTypes() {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_ACTIVE);

  return (
    <section
      className="section-base"
      onMouseLeave={() => setActiveIndex(DEFAULT_ACTIVE)}
    >
      <div className="section-shell">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#6391f5] uppercase">
            Account Tiers
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Institutional Precision
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748b]">
            Tailored trading conditions designed to meet the rigorous demands of
            professional market participants.
          </p>
        </div>

        <div className="section-panel mt-10 p-6 lg:p-8">
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {plans.map((plan, index) => (
              <AccountCard
                key={plan.name}
                plan={plan}
                isActive={activeIndex === index}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
