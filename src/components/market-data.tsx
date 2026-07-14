import { Sparkline } from "@/components/sparkline";
import { Network, RefreshCw, Zap } from "lucide-react";

// Static mock data — decorative only, not connected to live feeds.
const mockMarketData = {
  status: {
    latency: "Equinix LD4: 0.2ms",
    updateInterval: "Update: 100ms",
  },
  forex: {
    change: "+0.12%",
    pairs: [
      { pair: "EURUSD", value: "1.08542" },
      { pair: "GBPUSD", value: "1.26451" },
      { pair: "USDJPY", value: "151.241" },
      { pair: "AUDUSD", value: "0.65123" },
    ],
  },
  crypto: {
    change: "+2.92%",
    pairs: [
      { pair: "BTCUSD", value: "64,218.5" },
      { pair: "ETHUSD", value: "3,452.12" },
    ],
    sparkline: [3400, 3410, 3395, 3420, 3435, 3440, 3452],
  },
  metals: {
    gold: { label: "XAUUSD (Gold)", value: "2,384.12", change: "+0.15%" },
    silver: { label: "XAGUSD (Silver)", value: "28.42", change: "+0.42%" },
  },
  indices: {
    change: "+0.72%",
    value: "5,142.20",
    label: "US500 Cash",
  },
} as const;

function CardShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-[#1e293b]/60 bg-bg-elevated p-5 ${className}`}
    >
      {children}
    </div>
  );
}

function ChangeBadge({ value }: { value: string }) {
  return (
    <span className="text-xs font-medium text-[#22c55e]">{value}</span>
  );
}

function CardHeader({
  label,
  change,
  icon,
  badge,
}: {
  label: string;
  change?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-[10px] font-semibold tracking-[0.15em] text-[#64748b] uppercase">
          {label}
        </span>
      </div>
      {badge ?? (change ? <ChangeBadge value={change} /> : null)}
    </div>
  );
}

function ForexCard() {
  const { forex } = mockMarketData;

  return (
    <CardShell className="lg:col-span-5">
      <CardHeader
        label="Forex Majors"
        change={forex.change}
        icon={<RefreshCw className="h-3.5 w-3.5 text-[#64748b]" />}
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {forex.pairs.map((item) => (
          <div key={item.pair}>
            <p className="text-[10px] font-medium tracking-wide text-[#64748b] uppercase">
              {item.pair}
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-white sm:text-xl">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </CardShell>
  );
}

function CryptoCard() {
  const { crypto } = mockMarketData;

  return (
    <CardShell className="flex flex-col lg:col-span-3">
      <CardHeader label="Crypto 24/7" change={crypto.change} />
      <div className="space-y-3">
        {crypto.pairs.map((item) => (
          <div key={item.pair}>
            <p className="text-[10px] font-medium tracking-wide text-[#64748b] uppercase">
              {item.pair}
            </p>
            <p className="mt-0.5 font-mono text-lg font-semibold text-white">
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-4">
        <Sparkline
          data={[...crypto.sparkline]}
          positive
          className="h-10 w-full"
          fullWidth
        />
      </div>
    </CardShell>
  );
}

function MetalsCard() {
  const { metals } = mockMarketData;

  return (
    <CardShell className="flex flex-col lg:col-span-4 lg:row-span-2">
      <CardHeader
        label="Metals"
        badge={
          <span className="text-sm font-semibold italic text-[#6391f5]">
            Surgical
          </span>
        }
      />
      <div className="space-y-6">
        {[metals.gold, metals.silver].map((metal) => (
          <div key={metal.label}>
            <p className="text-[10px] font-medium tracking-wide text-[#64748b] uppercase">
              {metal.label}
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-white">
              {metal.value}
            </p>
            <p className="mt-1 text-xs font-medium text-[#22c55e]">
              {metal.change}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-8">
        <div className="rounded-lg border border-[#334155]/60 bg-bg-inset px-4 py-3 text-center">
          <span className="text-[10px] font-semibold tracking-[0.15em] text-white uppercase">
            Deep Liquidity Access
          </span>
        </div>
      </div>
    </CardShell>
  );
}

function IndicesCard() {
  const { indices } = mockMarketData;

  return (
    <CardShell className="lg:col-span-3">
      <CardHeader label="Indices" change={indices.change} />
      <p className="font-mono text-3xl font-semibold text-white">
        {indices.value}
      </p>
      <p className="mt-1 text-[10px] font-medium tracking-wide text-[#64748b] uppercase">
        {indices.label}
      </p>
    </CardShell>
  );
}

function PrecisionCard() {
  return (
    <CardShell className="lg:col-span-5">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-sm font-bold tracking-wide text-white uppercase">
            Precision demand. Trust delivered.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
            Institutional grade execution for global traders, ensuring every fill
            meets technical standards.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1e293b]/60 bg-bg-inset">
            <Zap className="h-4 w-4 text-[#6391f5]" />
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1e293b]/60 bg-bg-inset">
            <Network className="h-4 w-4 text-[#6391f5]" />
          </div>
        </div>
      </div>
    </CardShell>
  );
}

export function MarketData() {
  const { status } = mockMarketData;

  return (
    <section className="section-base">
      <div className="section-shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#6391f5] uppercase">
              Market Intelligence
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Real-time institutional liquidity feeds
            </h2>
          </div>

          <div className="flex items-center gap-4 rounded-lg border border-[#1e293b]/60 bg-bg-card px-4 py-2 text-[10px] font-medium tracking-wide text-[#64748b] uppercase">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
              {status.latency}
            </span>
            <span className="text-[#334155]">|</span>
            <span>{status.updateInterval}</span>
          </div>
        </div>

        <div className="mt-8 section-panel p-4 sm:p-5 lg:p-6">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:grid-rows-2">
          <ForexCard />
          <CryptoCard />
          <MetalsCard />
          <IndicesCard />
          <PrecisionCard />
        </div>
        </div>
      </div>
    </section>
  );
}
