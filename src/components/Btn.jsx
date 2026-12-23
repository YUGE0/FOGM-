import { Link } from "react-router-dom";
import Roll from "./Roll";
import { cx } from "../ui";

const base =
  "relative inline-flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full border border-transparent font-semibold tracking-[0.01em] transition duration-300";

const sizes = {
  md: "px-8 py-[15px] text-[0.95rem]",
  sm: "px-[18px] py-[11px] text-[14px]",
  lg: "px-6 py-[15px] text-[16px]",
};

const variants = {
  primary:
    "bg-[#1747e6] text-white shadow-[0_10px_24px_rgba(23,71,230,0.32)] hover:bg-[#0f3ac4] hover:text-white hover:shadow-[0_8px_22px_rgba(0,0,0,0.28)]",
  ghost:
    "border-white/[0.16] bg-white/[0.06] text-[#eaf0ff] backdrop-blur-[12px] hover:border-white/[0.22] hover:bg-white/[0.14] hover:text-white",
  light: "bg-[#eaf0ff] text-[#06102a] hover:-translate-y-px hover:text-[#06102a]",
  navy: "bg-[#132650] text-white hover:bg-[#1747e6] hover:text-white",
  onBlue:
    "border-white/30 bg-white/[0.14] text-white hover:border-white/40 hover:bg-white/[0.22] hover:text-white",
};

export default function Btn({
  href,
  to,
  variant = "primary",
  size = "md",
  block = false,
  fx = true,
  roll = false,
  className = "",
  children,
  ...props
}) {
  const cls = cx(base, sizes[size], variants[variant], block && "flex w-full", className);
  const label = roll ? <Roll>{children}</Roll> : children;
  const fxProps = fx ? { "data-fx": true } : {};

  if (to) {
    return (
      <Link to={to} className={cls} {...fxProps} {...props}>
        {label}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    return (
      <a
        href={href}
        className={cls}
        {...fxProps}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {label}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...fxProps} {...props}>
      {label}
    </button>
  );
}
