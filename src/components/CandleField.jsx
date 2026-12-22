import { useEffect, useRef } from "react";

export default function CandleField({ bg = "#040A17", alpha = 0.22 }) {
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
    let off = 0;
    let C = [];
    let px = 100;
    let trend = 0;
    let mouse = { x: -1e4, y: -1e4, in: false };
    let hl = [];
    let vMn = null;
    let vMx = null;
    let run = true;
    let raf = 0;
    const step = 26;
    const bw = Math.max(4, Math.round(step * 0.6));
    const SQ = 0.4;

    const g = () => {
      let u = 0;
      let v = 0;
      while (!u) u = Math.random();
      while (!v) v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    const mk = () => {
      const open = px;
      const drift = trend * 0.5;
      trend *= 0.85;
      let body = g() * 0.9 + drift + (100 - px) * 0.012;
      body = Math.max(-2.6, Math.min(2.6, body));
      const close = open + body;
      px = close;
      return {
        o: open,
        c: close,
        h: Math.max(open, close) + Math.abs(g()) * 0.45,
        l: Math.min(open, close) - Math.abs(g()) * 0.45,
        lift: 0,
      };
    };
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (W < 1 || H < 1) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const need = Math.ceil(W / step) + 3;
      while (C.length < need) C.push(mk());
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top, in: true };
    };
    const onLeave = () => {
      mouse.in = false;
    };
    const onClick = (e) => {
      if (e.target.closest("a,button,input,select,textarea")) return;
      const r = cv.getBoundingClientRect();
      trend += e.clientY < r.top + r.height / 2 ? 4 : -4;
      hl.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: 0 });
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);

    const io = new IntersectionObserver((es) => {
      run = es[0].isIntersecting;
      if (run) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);

    function draw() {
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      if (!reduce) {
        off += 0.55;
        if (off >= step) {
          off -= step;
          C.shift();
          C.push(mk());
        }
      }
      let mn0 = Infinity;
      let mx0 = -Infinity;
      for (const c of C) {
        if (c.l < mn0) mn0 = c.l;
        if (c.h > mx0) mx0 = c.h;
      }
      const mid0 = (mn0 + mx0) / 2;
      const half = Math.max(mx0 - mn0, 14) / 2;
      if (vMn == null) {
        vMn = mid0 - half;
        vMx = mid0 + half;
      } else {
        vMn += (mid0 - half - vMn) * 0.04;
        vMx += (mid0 + half - vMx) * 0.04;
      }
      const top = H * 0.05;
      const bot = H * 0.95;
      const span = vMx - vMn || 1;
      const Y = (v) => bot - ((v - vMn) / span) * (bot - top);
      const cy = (top + bot) / 2;
      const th = (xr) => Math.max(-1.5707, Math.min(1.5707, ((xr - W / 2) / (W / 2)) * 1.5707));
      const PX = (xr) => W / 2 + (W / 2) * Math.sin(th(xr));
      const KV = (xr) => 1 - SQ * (0.5 - 0.5 * Math.cos(th(xr)));
      const PY = (xr, y) => cy + (y - cy) * KV(xr);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(126,160,255,.07)";
      for (let k = 0; k <= 6; k++) {
        const yy = top - (bot - top) * 0.15 + ((bot - top) * 1.3 * k) / 6;
        ctx.beginPath();
        for (let s = 0; s <= 60; s++) {
          const xr = (W * s) / 60;
          s ? ctx.lineTo(PX(xr), PY(xr, yy)) : ctx.moveTo(PX(xr), PY(xr, yy));
        }
        ctx.stroke();
      }
      for (let m = 1; m < 12; m++) {
        const xr = (W * m) / 12;
        ctx.beginPath();
        ctx.moveTo(PX(xr), PY(xr, top - (bot - top) * 0.15));
        ctx.lineTo(PX(xr), PY(xr, bot + (bot - top) * 0.15));
        ctx.stroke();
      }
      ctx.beginPath();
      let ma = null;
      C.forEach((c, i) => {
        ma = ma == null ? c.c : ma + (c.c - ma) * 0.18;
        const xr = i * step - off + step / 2;
        i ? ctx.lineTo(PX(xr), PY(xr, Y(ma))) : ctx.moveTo(PX(xr), PY(xr, Y(ma)));
      });
      ctx.strokeStyle = "rgba(126,160,255,.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      C.forEach((c, i) => {
        const xr = i * step - off + step / 2;
        const x = PX(xr);
        const kc = Math.cos(th(xr));
        if (kc < 0.04) return;
        const near = mouse.in ? Math.max(0, 1 - Math.abs(x - mouse.x) / 150) : 0;
        c.lift += (near - c.lift) * 0.15;
        const up = c.c >= c.o;
        const a = (alpha + (0.95 - alpha) * c.lift) * Math.pow(kc, 0.6);
        const lift = c.lift * 6;
        const col = up ? (c.lift > 0.3 ? "#2FD39A" : "#4C7BFF") : c.lift > 0.3 ? "#FF6B74" : "#6E7FA6";
        const yO = PY(xr, Y(c.o));
        const yC = PY(xr, Y(c.c));
        ctx.globalAlpha = a;
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, PY(xr, Y(c.h)) - lift);
        ctx.lineTo(x, PY(xr, Y(c.l)) - lift);
        ctx.stroke();
        const w = Math.max(1, bw * (1 + c.lift * 0.2) * (1 - SQ * 0.75 * (1 - kc)));
        const t = Math.min(yO, yC) - lift;
        const h = Math.max(2, Math.abs(yC - yO));
        if (c.lift > 0.2) {
          ctx.shadowColor = col;
          ctx.shadowBlur = 14 * c.lift;
        }
        if (up) ctx.fillRect(x - w / 2, t, w, h);
        else {
          ctx.fillStyle = bg;
          ctx.fillRect(x - w / 2, t, w, h);
          ctx.strokeRect(x - w / 2 + 0.5, t + 0.5, w - 1, h - 1);
        }
        ctx.shadowBlur = 0;
      });
      ctx.globalAlpha = 1;
      hl = hl.filter((h) => h.t < 1);
      for (const h of hl) {
        h.t += 0.025;
        ctx.strokeStyle = "#7EA0FF";
        ctx.globalAlpha = 1 - h.t;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 8 + h.t * 70, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    }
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
  }, [bg, alpha]);

  return <canvas ref={ref} className="fx-canvas" aria-hidden="true" />;
}
