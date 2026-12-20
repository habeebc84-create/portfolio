import { useEffect, useRef, useState } from "react";

export default function Galaxy() {
  const canvas = useRef(null);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const phase = useRef(0);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => {
      if (media.matches) setPaused(true);
    };
    media.addEventListener("change", reduce);
    let seed = 319;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const normal = () => random() + random() + random() - 1.5;
    // Each star has a fixed position in one of four logarithmic arms.
    const stars = Array.from({ length: 18500 }, (_, i) => {
      const r = 0.02 + random() ** 0.85;
      const a =
        Math.log(r) * 1.75 +
        ((Math.floor(i / 2) % 4) * Math.PI) / 2 +
        normal() * (i % 5 === 0 ? 3 : 0.28);
      return [
        r * Math.cos(a),
        r * Math.sin(a),
        normal() * (0.025 + 0.03 * r),
        (0.4 + random() ** 6 * 1.8) * (1 - r * 0.42),
      ];
    });
    const sky = Array.from({ length: 850 }, () => [
      random(),
      random(),
      random() ** 6 * 1.8 + 0.35,
    ]);
    let w,
      h,
      frame,
      last = 0,
      pitch = 0,
      target = 0;
    function glow(radius, color) {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      g.addColorStop(0, color);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius);
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.fillStyle = "#ddd7ff99";
      for (const [x, y, d] of sky) ctx.fillRect(w * x, h * y, d, d);
      const mobile = w < 760;
      const R = mobile ? w * 0.65 : Math.min(w * 0.4, h * 0.81);
      ctx.translate(w * (mobile ? 0.53 : 0.775), h * (mobile ? 0.76 : 0.49));
      ctx.rotate(-0.54);
      ctx.globalCompositeOperation = "lighter";
      ctx.save();
      ctx.scale(1, 0.46);
      glow(R, "#5326a5ae");
      ctx.restore();
      const angle = phase.current,
        c = Math.cos(angle),
        s = Math.sin(angle);
      const tilt = 0.51 + pitch,
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const colors = ["#6142d688", "#8160ff99", "#ac81ffbb", "#ece0ffdd"];
      const step = mobile ? 2 : 1;
      for (let i = 0; i < stars.length; i += step) {
        if (i % 500 === 0) ctx.fillStyle = colors[Math.floor(i / 500) % 4];
        const [x, y, z, d] = stars[i];
        const u = c * x - s * y,
          v = s * x + c * y;
        const k = 3 / (3 - v * ct + z * st);
        const size = d * k * (mobile ? 0.97 : 1.38);
        ctx.fillRect(R * u * k, R * (v * st + z * ct) * k, size, size);
      }
      ctx.save();
      ctx.scale(1, 0.35);
      glow(R * 0.48, "#8852ffc9");
      glow(R * 0.22, "#e0acff");
      ctx.restore();
      glow(R * 0.12, "#a383ff");
      ctx.rotate(0.54);
      ctx.scale(1, 0.025);
      glow(R * 0.36, "#fffaff");
      ctx.scale(0.05, 35);
      glow(R * 0.24, "#ffffff");
      ctx.restore();
    }
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 1.5);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * scale;
      el.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    });
    resize.observe(el);
    function tick(now) {
      if (now - last > 40) {
        phase.current += Math.min(now - last, 60) * 0.00009;
        pitch += (target - pitch) * 0.1;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !paused) frame = requestAnimationFrame(tick);
    });
    visibility.observe(el);
    const move = (e) => {
      target = (e.clientY / innerHeight - 0.5) * 0.29;
    };
    if (!paused) window.addEventListener("pointermove", move);
    return () => {
      resize.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      media.removeEventListener("change", reduce);
    };
  }, [paused]);
  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <button
        className="orbit"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play galaxy" : "Pause galaxy"}
      >
        {paused ? "▶" : "❚❚"}
      </button>
    </>
  );
}
