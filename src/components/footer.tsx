import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Compare: [
    "Trading Costs",
    "Accounts",
    "Deposits and Withdrawals",
    "About us",
    "Partner with FOGM",
  ],
  Trading: [
    "Trading Currencies CFDs",
    "Trading Metal CFDs",
    "Trading Energy CFDs",
    "Trading Index CFDs",
    "Trading CFD",
  ],
  Insights: [
    "Events & Webinars",
    "News & Media",
    "Talk to us",
    "FAQs",
    "Legal Documents & Disclosures",
  ],
} as const;

const columnSubtitles = {
  Compare: "Trade with FOGM",
  Trading: "Market & Tools",
  Insights: "Educational Materials",
} as const;

const quickLinks = ["FAQs", "Legal", "Data Protection", "Complaints"] as const;

const socials = [
  {
    href: "#",
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.931-1.956 1.886v2.283h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#1e293b]/50 bg-bg-footer pt-16 pb-8">
      <div className="section-shell">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="#" className="inline-block">
              <Image
                src="/fastone-logo-text2.svg"
                alt="FOGM"
                width={120}
                height={23}
                className="h-6 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#64748b]">
              The ultimate destination for institutional traders seeking surgical
              precision and deep liquidity.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-[#1e293b] text-[#64748b] transition-colors hover:border-[#6391f5]/40 hover:text-[#94a3b8]"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {(
            Object.entries(footerLinks) as [
              keyof typeof footerLinks,
              readonly string[],
            ][]
          ).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[11px] font-bold tracking-[0.14em] text-white uppercase">
                {category}
              </h4>
              <p className="mt-2 border-b border-dashed border-[#334155] pb-2 text-[10px] font-medium tracking-[0.12em] text-[#64748b] uppercase">
                {columnSubtitles[category]}
              </p>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-[#64748b] transition-colors hover:text-[#94a3b8]"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-start gap-x-8 gap-y-3 border-y border-[#1e293b]/40 py-5 sm:justify-between">
          {quickLinks.map((link) => (
            <Link
              key={link}
              href="#"
              className="text-sm text-[#64748b] transition-colors hover:text-[#94a3b8]"
            >
              {link}
            </Link>
          ))}
        </div>

        <div className="section-panel mt-12 p-6">
          <h4 className="text-[10px] font-semibold tracking-[0.14em] text-[#6391f5] uppercase">
            Risk Disclosure & Regulation
          </h4>
          <p className="mt-3 text-xs leading-relaxed text-[#64748b]">
            Trading CFDs and leveraged products carries a high level of risk and
            may not be suitable for all investors. You may lose more than your
            initial deposit. FOGM (Institutional) Ltd operates through regulated
            entities authorised by the Securities and Commodities Authority
            (SCA), Financial Services Commission (FSC) Mauritius, and the
            Financial Services Regulatory Authority (FSRA) Saint Lucia. Client
            funds are held in segregated accounts with tier-1 custodians. Please
            ensure you fully understand the risks involved before trading.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#1e293b]/40 pt-6 sm:flex-row sm:items-center">
          <p className="text-[10px] font-medium tracking-[0.08em] text-[#475569] uppercase">
            © FOGM Limited All rights reserved. Regulated by the FSC Under License
            No. C113011860
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((link) => (
              <Link
                key={link}
                href="#"
                className="text-[10px] font-medium tracking-[0.08em] text-[#475569] uppercase transition-colors hover:text-[#94a3b8]"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
