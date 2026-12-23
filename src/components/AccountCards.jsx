import { ACCOUNTS, REGISTER_URL } from "../data/site";
import Btn from "./Btn";
import { badge, cx, grid3 } from "../ui";

const BADGES = {
  standard: { label: "Most flexible" },
  "raw-spread": { label: "Most popular", className: "bg-[rgba(14,159,110,.14)] text-[#5EE0A8]" },
  zero: { label: "0.0 spreads", className: "bg-white/[0.12] text-white", navy: true, btn: "light" },
};

const BTN = {
  standard: "primary",
  "raw-spread": "navy",
  zero: "light",
};

export default function AccountCards() {
  return (
    <div className={cx(grid3, "items-stretch")} data-reveal-group>
      {ACCOUNTS.map((acc) => {
        const info = BADGES[acc.id] || {};
        return (
          <div
            key={acc.id}
            data-reveal
            className={cx(
              "relative flex flex-col overflow-hidden rounded-[26px] border p-[26px]",
              info.navy ? "border-transparent bg-[#132650]" : "border-white/[0.09] bg-[#0c1830]"
            )}
          >
            {acc.featured && (
              <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#7EA0FF,#1747E6)]" />
            )}
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <div className="text-[19px] font-bold tracking-[-0.02em]">{acc.name} Account</div>
              {info.label && <span className={cx(badge, info.className)}>{info.label}</span>}
            </div>
            <p className="mt-2 text-[15px] font-medium leading-[1.6] text-[#C3CFE6]">{acc.tagline}</p>
            <div className="mt-[18px] flex items-baseline gap-2">
              <span className="text-[38px] font-bold tracking-[-0.04em] text-white">{acc.deposit}</span>
              <span className={cx("text-[14px]", info.navy ? "text-[#B7C4DE]" : "text-[#A3B3D1]")}>{acc.depositLabel}</span>
            </div>
            <div className="mt-4 mb-[18px]">
              {[
                ["Leverage", acc.leverage],
                ["Commission", acc.commission],
                ["Spreads", acc.spread],
                ["Gold spread", acc.goldSpread],
                ["Minimum trade size", acc.tradeSize],
                ["Platform", acc.platform],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 border-t border-white/[0.07] py-[9px] text-[14px]">
                  <span className="font-medium text-[#c3cfe6]">{label}</span>
                  <span className="text-right font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto">
              <Btn href={REGISTER_URL} variant={BTN[acc.id] || "primary"} size="sm" block roll>
                Open {acc.name} Account
              </Btn>
            </div>
          </div>
        );
      })}
    </div>
  );
}
