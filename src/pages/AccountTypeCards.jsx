import { useState } from "react";
import { useNavigate } from "react-router-dom";
const accounts = [
  {
    key: "standard",
    title: "Standard Account",
    ribbon: "Standard",
    blurb:
      "An excellent option for all types of traders, featuring tight spreads.",
    cta: "Open Account",
  },
  {
    key: "gold",
    title: "Gold Account",
    ribbon: "Gold",
    blurb:
      "Similar to Standard account, you’ll enjoy ZERO spreads for over 90% of the trading day, low commissions capped at 3.5 USD per lot per side and opportunity to earn exciting rebates of up to 21% of your commissions. MINIMUM deposit $1,000.",
    cta: "Open Account",
  },
  {
    key: "zero",
    title: "Zero Spread Account",
    ribbon: "Zero Spread",
    blurb:
      "Enjoy true 0.0 spreads on deposits up to $1,000 with absolutely zero commission and no hidden fees. Trade confidently with negative balance protection, ensuring you never lose more than your deposit. Access both spot and futures products on a single platform, backed by lightning-fast execution at market speed. With a wide range of instruments including FX, commodities, indices, precious metals, currencies, and crypto, FOGM gives you the edge you need in every market.",
    cta: "Open Account",
  },
];
export default function AccountTypeCards() {
  const [selected, setSelected] = useState(1);
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  const active = hovered ?? selected;

  return (
    <div className="w-full">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl text-center lg:text-5xl font-bold leading-snug">
        <span className="bg-gradient-to-r from-[#4575FF] to-[#92AEFF] bg-clip-text text-transparent">
          Account Types
        </span>
      </h2>
      <p className="max-w-3xl text-center text-sm sm:text-lg place-self-center-safe py-4 text-white/70">
        At FOGM, we understand that every trader has unique needs and
        preferences. Explore our account types and choose the one that best fits
        your goals.
      </p>

      {/* Top pills */}
      <div className="my-6 flex justify-center gap-2">
        {accounts.map((a, i) => (
          <button
            key={a.key}
            onClick={() => setSelected(i)}
            className={[
              "px-3 py-1.5 rounded-md text-xs md:text-sm border cursor-pointer",
              "bg-gradient-to-r from-[#4575FF] to-[#92AEFF]",
              i === active
                ? "bg-white/10 border-white/20 text-black bg-clip-padding"
                : "bg-white/5 border-white/10 hover:text-white bg-clip-text text-transparent",
            ].join(" ")}
          >
            {a.ribbon} Account
          </button>
        ))}
      </div>

      <div className="lg:hidden relative">
        {/* Slide */}
        <div className="rounded-2xl bg-gradient-to-r from-[#4575FF] to-[#92AEFF] p-[1px]">
          <div className="rounded-2xl bg-[#0A0F2C] p-6">
            <div className="mx-auto max-w-[34rem] text-center">
              <h3 className="text-2xl font-bold text-white mb-3">
                {accounts[selected].title}
              </h3>

              <div
                className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-[#92AEFF] to-transparent"
                aria-hidden
              />

              <p className="text-gray-300/95 text-sm md:text-base leading-relaxed">
                {accounts[selected].blurb}
              </p>

              <button
                onClick={() => navigate("/account-comparison")}
                className="mt-6 inline-flex items-center justify-center rounded-xl cursor-pointer px-4 py-2 text-sm font-semibold text-black bg-gradient-to-r from-[#4575FF] to-[#92AEFF] hover:opacity-95 active:opacity-90"
                type="button"
              >
                {accounts[selected].cta}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Desktop (lg+): 3 panels with expand-on-hover/click ===== */}
      <div className="hidden lg:flex gap-6">
        {accounts.map((acc, i) => {
          const isActive = i === active;
          return (
            <div
              key={acc.key}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelected(i)}
              className={[
                isActive ? "flex-[3]" : "flex-1",
                "relative transition-all duration-500 ease-in-out",
                "rounded-2xl bg-gradient-to-r from-[#4575FF] to-[#92AEFF] p-[1px]",
                "h-[25rem] cursor-pointer overflow-hidden",
              ].join(" ")}
            >
              <div
                className={[
                  "h-full rounded-2xl bg-[#0A0F2C] py-8",
                  "shadow-[0_0_0_1px_rgba(146,174,255,0.15)_inset]",
                  "flex items-center justify-center",
                ].join(" ")}
              >
                {/* Collapsed vertical label */}
                <div
                  className={[
                    "absolute inset-0 flex items-center justify-center",
                    "transition-opacity duration-300",
                    isActive ? "opacity-0 pointer-events-none" : "opacity-100",
                  ].join(" ")}
                >
                  <div className="rotate-270 tracking-wide text-white/90 font-semibold">
                    <span className="inline-block px-3 py-2 rounded-md bg-gradient-to-r from-[#4575FF]/20 to-[#92AEFF]/20 border border-white/10">
                      {acc.ribbon} Account
                    </span>
                  </div>
                </div>

                {/* Expanded content */}
                <div
                  className={[
                    "w-full transition-all duration-300 h-full",
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2 pointer-events-none",
                  ].join(" ")}
                >
                  <div className="relative mx-auto px-4 text-center h-full">
                    {/* LEFT BACKGROUND LOGO */}
                    <div
                      className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-2/3 h-full bg-no-repeat bg-left opacity-10 bg-[length:80%_auto]"
                      style={{
                        backgroundImage: "url('/fastone-logo.png')",
                      }}
                    />

                    {/* CONTENT */}
                    <div className="relative z-10">
                      <h3 className="text-4xl font-bold text-white mb-3">
                        {acc.title}
                      </h3>

                      <div
                        className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-[#92AEFF] to-transparent"
                        aria-hidden
                      />

                      <p className="text-gray-300/95 text-base leading-relaxed">
                        {acc.blurb}
                      </p>

                      <button
                        onClick={() => navigate("/account-comparison")}
                        className="mt-6 inline-flex items-center justify-center rounded-xl cursor-pointer px-5 py-2 text-sm font-semibold text-[#000] bg-gradient-to-r from-[#4575FF] to-[#92AEFF] hover:opacity-95 hover:text-[#fff]"
                        type="button"
                      >
                        {acc.cta}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
