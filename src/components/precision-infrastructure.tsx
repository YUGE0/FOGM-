import Image from "next/image";
import {
  CreditCard,
  Database,
  Eye,
  Monitor,
  Network,
  Shield,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const topFeatures = [
  { icon: Monitor, label: "Trading Platforms" },
  { icon: Shield, label: "Trusted Regulation" },
  { icon: Eye, label: "NDD Execution" },
  { icon: Zap, label: "STP Technologies" },
] as const;

const sideCards = {
  left: [
    {
      icon: Database,
      title: "Institutional Liquidity",
      description:
        "Direct integration with Top-Tier banks and liquidity hubs.",
      accent: "right" as const,
    },
    {
      icon: CreditCard,
      title: "Instant Withdrawals",
      description:
        "Fast processing times directly to your choice of provider.",
      accent: "right" as const,
    },
  ],
  right: [
    {
      icon: ShieldCheck,
      title: "Secure Deposits",
      description:
        "Decades of industry heritage ensuring your capital's safety.",
      accent: "left" as const,
    },
    {
      icon: Network,
      title: "Core Platforms",
      description: "Industry-leading MT4 & MT5 trading terminals.",
      accent: "left" as const,
    },
  ],
} as const;

function InfraCard({
  children,
  className,
  accent,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: "left" | "right" | "full";
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[#1e293b]/60 bg-bg-elevated",
        accent === "full" && "border-[#6391f5]/50",
        accent === "left" && "border-l-2 border-l-[#6391f5]",
        accent === "right" && "border-r-2 border-r-[#6391f5]",
        className
      )}
    >
      {children}
    </div>
  );
}

function TopFeatureCard({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <InfraCard className="flex items-center gap-3 px-4 py-4 sm:justify-center sm:px-3">
      <Icon className="h-4 w-4 shrink-0 text-[#6391f5]" strokeWidth={1.75} />
      <span className="text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
        {label}
      </span>
    </InfraCard>
  );
}

function SideFeatureCard({
  icon: Icon,
  title,
  description,
  accent,
  align = "left",
  stretch = false,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  accent: "left" | "right";
  align?: "left" | "right";
  stretch?: boolean;
}) {
  const isRight = align === "right";

  return (
    <InfraCard
      accent={accent}
      className={cn(
        "bg-bg-inset p-5 sm:p-6",
        stretch && "flex w-full flex-1 flex-col justify-center",
        stretch && isRight && "rounded-r-none",
        stretch && !isRight && "rounded-l-none"
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-3",
          isRight ? "items-start text-left md:items-end md:text-right" : "items-start text-left"
        )}
      >
        <Icon className="h-5 w-5 text-[#6391f5]" strokeWidth={1.75} />
        <h4 className="text-[11px] font-bold tracking-[0.14em] text-white uppercase">
          {title}
        </h4>
        <p className="text-[13px] leading-relaxed text-[#64748b]">{description}</p>
      </div>
    </InfraCard>
  );
}

function CenterCard() {
  return (
    <InfraCard
      accent="full"
      className="bg-bg-inset rounded-none border-none flex h-full w-full md:w-3/4 min-h-[420px] flex-col items-center justify-center px-6 py-10 text-center sm:px-8 sm:py-12 md:py-14"
    >
      <h3 className="text-xl font-bold text-white sm:text-2xl">
        Why <span className="text-[#6391f5]">Trade</span> with Us
      </h3>

      <div className="mt-8 flex w-full max-w-[260px] items-center justify-center rounded-md px-8 py-8 sm:mt-10">
        <Image
          src="/fastone-logo-text2.svg"
          alt="FOGM"
          width={200}
          height={38}
          className="h-9 w-auto"
        />
      </div>

      <p className="mt-8 max-w-[280px] text-[13px] leading-relaxed text-[#6391f5] sm:mt-10">
        Execution with integrity. We combine security, speed, and institutional
        liquidity to help you navigate global markets effortlessly.
      </p>
    </InfraCard>
  );
}

export function PrecisionInfrastructure() {
  const allSideCards = [...sideCards.left, ...sideCards.right];

  return (
    <section className="section-raised">
      <div className="section-shell">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#6391f5] uppercase">
            Experience FOGM
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Precision Infrastructure
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#64748b]">
            Comprehensive toolset designed for traders of all levels, backed by
            multi-jurisdictional clarity.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {topFeatures.map((feature) => (
              <TopFeatureCard key={feature.label} {...feature} />
            ))}
          </div>

          {/* Mobile */}
          <div className="space-y-4 md:hidden">
            <CenterCard />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {allSideCards.map((card) => (
                <SideFeatureCard
                  key={card.title}
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                  accent="left"
                  align="left"
                />
              ))}
            </div>
          </div>

          {/* Desktop — 4-col grid aligned with top feature row */}
          <div className="hidden md:grid md:grid-cols-4 md:items-stretch md:gap-4 mt-20">
            <div className="col-span-1 flex h-full min-h-0 flex-col gap-4">
              {sideCards.left.map((card) => (
                <SideFeatureCard
                  key={card.title}
                  {...card}
                  align="right"
                  stretch
                />
              ))}
            </div>

            <div className="col-span-2 flex justify-center min-h-0">
              <CenterCard />
            </div>

            <div className="col-span-1 flex h-full min-h-0 flex-col gap-4">
              {sideCards.right.map((card) => (
                <SideFeatureCard
                  key={card.title}
                  {...card}
                  align="left"
                  stretch
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
