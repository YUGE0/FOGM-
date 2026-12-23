export const wrap = "mx-auto w-full max-w-[1200px]";
export const wrapM = "mx-auto w-full max-w-[1080px]";
export const wrapS = "mx-auto w-full max-w-[860px]";

export const sec = "relative scroll-mt-[90px] px-6 py-24";
export const secA = `${sec} bg-[#0c1830]`;
export const secB = `${sec} bg-[#08132a]`;
export const secC = `${sec} bg-[#040a17]`;

export const eyebrow =
  "mb-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#7ea0ff]";
export const h2 =
  "mt-3.5 text-[clamp(34px,4.4vw,54px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white";
export const lead = "mt-4 max-w-[680px] text-[17px] leading-[1.6] text-[#a3b3d1]";
export const h3 = "m-0 text-[22px] font-semibold tracking-[-0.02em] text-white";
export const num = "font-mono text-[14px] font-semibold text-[#7ea0ff]";

export const grid2 =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-10";
export const grid3 =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4";
export const grid4 =
  "grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4";

export const card =
  "rounded-[26px] border border-white/[0.09] bg-[#0c1830] p-[26px]";
export const cardA =
  "rounded-[26px] border border-white/[0.09] bg-[#08132a] p-[26px]";
export const cardNavy =
  "rounded-[26px] border border-transparent bg-[#132650] p-[26px]";
export const cardGlass =
  "rounded-[26px] border border-white/[0.14] bg-white/[0.07] p-[26px] backdrop-blur-[20px]";
export const cardLink =
  "flex min-h-[180px] flex-col justify-between text-[#eaf0ff] transition duration-200 hover:-translate-y-0.5 hover:border-[rgba(126,160,255,0.4)] hover:text-[#eaf0ff] hover:shadow-[0_16px_36px_rgba(0,0,0,0.3)]";
export const cardP = "mt-2 text-[15px] leading-[1.6] text-[#a3b3d1]";
export const go = "mt-[18px] text-[14px] font-semibold text-[#7ea0ff]";

export const chip =
  "rounded-full border border-white/10 bg-white/[0.07] px-3 py-2 font-mono text-[13px] font-medium text-[#eaf0ff]";
export const badge =
  "shrink-0 whitespace-nowrap rounded-full bg-[rgba(23,71,230,0.18)] px-[9px] py-[5px] text-[11px] font-semibold text-[#7ea0ff]";

export const circ =
  "grid h-12 w-12 place-items-center rounded-full border border-white/[0.22] bg-white/[0.06] text-[18px] text-white hover:bg-white/[0.16]";

export function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}
