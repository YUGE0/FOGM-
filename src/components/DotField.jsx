import { useEffect, useRef } from "react";

export default function DotField({ gap = 24, a0 = 0.22, dot = "#7EA0FF", hi = "#C9D6FF" }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const host = cv.parentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let D = [];
    let t = 0;
    let mouse = { x: -1e4, y: -1e4, in: false };
    let waves = [];
    let auto = 0;
    let run = true;
    let raf = 0;

    const size = () => {
      const r = cv.getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (W < 1 || H < 1) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      D = [];
      for (let y = gap / 2; y < H; y += gap) {
        for (let x = gap / 2; x < W; x += gap) D.push({ x, y, ox: 0, oy: 0, g: 0 });
      }
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(host);

    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top, in: true };
    };
    const onLeave = () => {
      mouse.in = false;
    };
    const onClick = (e) => {
      if (e.target.closest("a,button")) return;
      const r = cv.getBoundingClientRect();
      waves.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 0 });
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);

    function draw() {
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      t += reduce ? 0 : 0.012;
      if (!reduce) {
        auto += 1;
        if (auto % 420 === 0) waves.push({ x: Math.random() * W, y: Math.random() * H, r: 0, soft: true });
      }
      waves.forEach((w) => {
        w.r += reduce ? 0 : 5;
      });
      waves = waves.filter((w) => w.r < Math.hypot(W, H));
      for (const d of D) {
        let g = 0.5 + 0.5 * Math.sin(t * 1.4 + (d.x + d.y) * 0.012);
        g = g * g * 0.35;
        let tx = 0;
        let ty = 0;
        if (mouse.in) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const k = 1 - dist / 150;
            g = Math.max(g, k);
            const push = k * k * 7;
            tx = (dx / (dist || 1)) * push;
            ty = (dy / (dist || 1)) * push;
          }
        }
        for (const w of waves) {
          const dd = Math.abs(Math.hypot(d.x - w.x, d.y - w.y) - w.r);
          if (dd < 26) g = Math.max(g, (1 - dd / 26) * (w.soft ? 0.45 : 1) * Math.max(0, 1 - w.r / 900));
        }
        d.g += (g - d.g) * 0.2;
        d.ox += (tx - d.ox) * 0.15;
        d.oy += (ty - d.oy) * 0.15;
        ctx.globalAlpha = a0 + (1 - a0) * d.g;
        ctx.fillStyle = d.g > 0.55 ? hi : dot;
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, 1 + 2.2 * d.g, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    }

    const io = new IntersectionObserver((entries) => {
      run = entries[0].isIntersecting;
      if (run) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    draw();

    return () => {
      run = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
    };
  }, [gap, a0, dot, hi]);

  return <canvas ref={ref} className="fx-canvas" aria-hidden="true" />;
}
