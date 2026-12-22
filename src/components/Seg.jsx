import { useLayoutEffect, useRef, useState } from "react";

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
    <div className={`seg ${className}`.trim()} role={role} aria-label={ariaLabel} ref={ref}>
      <span
        className={`seg-thumb${thumb.ready ? " is-ready" : ""}`}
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
            className={on ? "on" : ""}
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
