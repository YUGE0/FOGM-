import Image from "next/image";
import {
  Gauge,
  Headphones,
  Network,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Multi-Regulated",
    description: "Top-tier global licenses.",
  },
  {
    icon: Gauge,
    title: "Raw Spreads",
    description: "Direct access markups.",
  },
  {
    icon: Headphones,
    title: "Elite Support",
    description: "24/5 dedicated managers.",
  },
  {
    icon: Network,
    title: "Deep Liquidity",
    description: "20+ Bank/Non-bank LPs.",
  },
] as const;

export function BottomCTA() {
  return (
    <section className="flex min-h-full w-full flex-col justify-center border-t border-[#1e293b]/50 bg-bg-footer py-12 lg:min-h-screen lg:py-16">
      <div className="section-shell">
        <div className="section-panel grid items-center gap-10 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#6391f5] uppercase">
              Infrastructure
            </p>
            <h2 className="mt-4 max-w-lg text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Institutional grade power for modern traders.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#64748b] sm:text-base">
              Bridging retail accessibility with institutional execution power.
              Built on the same foundations as Tier-1 investment bank systems.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8">
              {features.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#6391f5]/25 bg-bg-inset">
                    <Icon
                      className="h-4 w-4 text-[#6391f5]"
                      strokeWidth={1.75}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[11px] font-bold tracking-[0.12em] text-white uppercase">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748b]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="section-inset flex min-h-[280px] w-full items-center justify-center p-8 lg:aspect-4/3 lg:min-h-0 lg:p-10">
            <div className="flex w-full max-w-sm items-center justify-center rounded-lg px-10 py-12">
              <Image
                src="/fastone-logo-text2.svg"
                alt="FOGM"
                width={240}
                height={46}
                className="h-12 w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
