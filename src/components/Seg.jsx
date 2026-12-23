import { useLayoutEffect, useRef, useState } from "react";
import { cx } from "../ui";

export default function Seg({
  options,
  value,
  onChange,
  className = "",
  role = "group",
  ariaLabel,
}) {
  const ref = useRef(null);
  const [thumb, setThumb] = useState({ x: 0, y: 0, w: 0, h: 0, ready: false });
  const isTabs = role === "tablist";
  const optionKey = options.map((opt) => `${opt.value}:${opt.label}`).join("|");
  const mono = className.includes("mono");

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const update = () => {
      const btn = root.querySelector("button.on");
      if (!btn) return;
      setThumb({
        x: btn.offsetLeft,
        y: btn.offsetTop,
        w: btn.offsetWidth,
        h: btn.offsetHeight,
        ready: true,
      });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(root);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [value, optionKey]);

  return (
    <div className={cx("relative flex w-fit flex-wrap gap-1 rounded-full bg-white/[0.06] p-1", className)} role={role} aria-label={ariaLabel} ref={ref}>
      <span
        className={cx(
          "seg-thumb pointer-events-none absolute top-0 left-0 rounded-full bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_14px_rgba(0,0,0,0.3)]",
          thumb.ready ? "is-ready opacity-100 transition-[transform,width,height] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]" : "opacity-0"
        )}
        aria-hidden="true"
        style={{
          width: thumb.w,
          height: thumb.h,
          transform: `translate(${thumb.x}px, ${thumb.y}px)`,
        }}
      />
      {options.map((opt) => {
        const on = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            className={cx(
              "relative z-[1] cursor-pointer rounded-full bg-transparent font-semibold transition-colors duration-[280ms]",
              mono ? "px-3.5 py-[9px] font-mono text-[13px]" : "px-[18px] py-2.5 text-[14px]",
              on ? "on text-white" : "text-[#a3b3d1]"
            )}
            role={isTabs ? "tab" : undefined}
            aria-selected={isTabs ? on : undefined}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
