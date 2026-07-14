import { Button } from "@/components/ui/button";

const jurisdictions = [
  { code: "SCA", region: "United Arab Emirates" },
  { code: "FSC", region: "Mauritius" },
  { code: "FSA", region: "Saint Lucia" },
  { code: "SEGREGATED", region: "Tier-1 Custodians" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-bg-base lg:min-h-screen">
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="relative flex flex-1 flex-col items-center justify-center px-6 pt-28 pb-16 text-center lg:px-12">
        <p className="text-xs font-medium tracking-[0.2em] text-[#6391f5] uppercase">
          Authorised across four jurisdictions
        </p>

        <h1 className="mt-8 max-w-5xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          A broker built to be{" "}
          <span className="text-[#6391f5]">trusted</span>, not just traded with.
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#94a3b8] sm:text-lg">
          Every client is onboarded to the regulated FOGM entity for their region
          — with clear disclosure of who holds your funds and under which
          licence.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button className="h-12 rounded-lg border-0 bg-[#6391f5] px-8 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_8px_32px_rgba(99,145,245,0.35)] hover:bg-[#5280e8]">
            Open an Account
          </Button>
          <Button
            variant="outline"
            className="h-12 rounded-lg border-[#334155] bg-transparent px-8 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#1e293b]/50 hover:text-white"
          >
            Read Disclosures
          </Button>
        </div>
      </div>

      <div className="relative border-t border-[#1e293b]/60 bg-bg-inset">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-[#1e293b]/60 md:grid-cols-4">
          {jurisdictions.map((item) => (
            <div
              key={item.code}
              className="flex flex-col items-center justify-center px-4 py-6 text-center"
            >
              <span className="text-sm font-bold tracking-wide text-white">
                {item.code}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.15em] text-[#64748b] uppercase">
                {item.region}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
