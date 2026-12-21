import { useEffect, useRef, useState } from "react";

const colors = ["#6142d688", "#8160ff99", "#ac81ffbb", "#ece0ffdd"];
const frameInterval = 1000 / 30;
const rotation = -0.54;
const cos = Math.cos(rotation),
  sin = Math.sin(rotation);

function makeField() {
  let seed = 319;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const normal = () => random() + random() + random() - 1.5;
  // The same four logarithmic arms at any viewport size. Pack x, y, z
  // and brightness together to avoid allocating an array for each star.
  const stars = new Float32Array(18500 * 4);
  for (let i = 0; i < stars.length; i += 4) {
    const r = 0.02 + random() ** 0.85;
    const index = i / 4;
    const a =
      Math.log(r) * 1.75 +
      ((Math.floor(index / 2) % 4) * Math.PI) / 2 +
      normal() * (index % 5 === 0 ? 3 : 0.28);
    stars[i] = r * Math.cos(a);
    stars[i + 1] = r * Math.sin(a);
    stars[i + 2] = normal() * (0.025 + 0.03 * r);
    stars[i + 3] = (0.4 + random() ** 6 * 1.8) * (1 - r * 0.42);
  }
  const sky = Array.from({ length: 850 }, () => [
    random(),
    random(),
    random() ** 6 * 1.8 + 0.35,
  ]);
  return { stars, sky };
}

export default function Galaxy() {
  const canvas = useRef(null);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const playback = useRef(null);
  useEffect(() => {
    playback.current?.(paused);
  }, [paused]);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    let phase = 0;
    // Short landscape screens use the side-by-side hero layout.
    const narrow = matchMedia(
      "(max-width: 760px) and (orientation: portrait), (max-width: 760px) and (min-height: 691px), (max-width: 559px)",
    );
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => {
      if (media.matches) setPaused(true);
    };
    media.addEventListener("change", reduce);
    let visible = false,
      stopped = media.matches,
      scrolling = false,
      idle;
    let field,
      w,
      h,
      mobile,
      scale,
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
      const { stars, sky } = field;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.fillStyle = "#ddd7ff99";
      for (const [x, y, d] of sky) ctx.fillRect(w * x, h * y, d, d);
      const R = mobile ? w * 0.65 : Math.min(w * 0.4, h * 0.81);
      const cx = w * (mobile ? 0.53 : 0.775),
        cy = h * (mobile ? 0.76 : 0.49);
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = "lighter";
      ctx.save();
      ctx.rotate(rotation);
      ctx.scale(1, 0.46);
      glow(R, "#5326a5ae");
      ctx.restore();
      const angle = phase,
        c = Math.cos(angle),
        s = Math.sin(angle);
      const tilt = 0.51 + pitch,
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const step = mobile ? 8 : 4;
      for (let i = 0; i < stars.length; i += step) {
        if (i % 2000 === 0) ctx.fillStyle = colors[Math.floor(i / 2000) % 4];
        const x = stars[i],
          y = stars[i + 1],
          z = stars[i + 2];
        const u = c * x - s * y,
          v = s * x + c * y;
        const k = 3 / (3 - v * ct + z * st);
        const size = stars[i + 3] * k * (mobile ? 0.97 : 1.38);
        // Rotate the projected positions instead of rotating thousands of
        // tiny rectangles. Only submit stars inside the canvas.
        const a = R * u * k,
          b = R * (v * st + z * ct) * k;
        const px = cos * a - sin * b,
          py = sin * a + cos * b;
        if (px < -cx - size || px > w - cx || py < -cy - size || py > h - cy)
          continue;
        ctx.fillRect(px, py, size, size);
      }
      ctx.rotate(rotation);
      ctx.save();
      ctx.scale(1, 0.35);
      glow(R * 0.48, "#8852ffc9");
      glow(R * 0.22, "#e0acff");
      ctx.restore();
      glow(R * 0.12, "#a383ff");
      ctx.rotate(-rotation);
      ctx.scale(1, 0.025);
      glow(R * 0.36, "#fffaff");
      ctx.scale(0.05, 35);
      glow(R * 0.24, "#ffffff");
      ctx.restore();
    }
    // The hero starts below the landing page. Defer building the field
    // and allocating its backing store until it can actually be seen.
    function sizeCanvas() {
      if (!visible || document.hidden) return;
      const width = el.clientWidth,
        height = el.clientHeight,
        ratio = Math.min(devicePixelRatio, 1.5);
      if (!width || !height) return;
      if (
        w === width &&
        h === height &&
        scale === ratio &&
        mobile === narrow.matches
      )
        return;
      field ??= makeField();
      w = width;
      h = height;
      mobile = narrow.matches;
      scale = ratio;
      el.width = w * scale;
      el.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    }
    const resize = new ResizeObserver(sizeCanvas);
    resize.observe(el);
    narrow.addEventListener("change", sizeCanvas);
    // Keep the last frame while scrolling. Resume without accumulating
    // time spent off screen, paused, or in a background tab.
    let nextFrame;
    function tick(now) {
      const elapsed = now - last;
      if (now >= nextFrame - 1) {
        // Carry fractional-frame time across refreshes (e.g. 90 or 144 Hz).
        nextFrame += frameInterval;
        if (nextFrame <= now) nextFrame = now + frameInterval;
        const dt = Math.min(elapsed, 60);
        phase += dt * 0.00009;
        pitch += (target - pitch) * (1 - Math.exp(-dt / 316));
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      sizeCanvas();
      if (visible && field && !stopped && !scrolling && !document.hidden) {
        last = performance.now();
        nextFrame = last + frameInterval;
        frame = requestAnimationFrame(tick);
      }
    }
    playback.current = (value) => {
      stopped = value;
      sync();
    };
    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "-65px 0px 0px" },
    );
    visibility.observe(el.parentElement);
    const move = (e) => {
      if (!stopped && visible && !scrolling && e.pointerType === "mouse")
        target = (e.clientY / innerHeight - 0.5) * 0.29;
    };
    function onScroll() {
      if (!visible || stopped) return;
      if (!scrolling) {
        scrolling = true;
        sync();
      }
      clearTimeout(idle);
      idle = setTimeout(() => {
        scrolling = false;
        sync();
      }, 120);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", move);
    document.addEventListener("visibilitychange", sync);
    return () => {
      playback.current = null;
      clearTimeout(idle);
      resize.disconnect();
      narrow.removeEventListener("change", sizeCanvas);
      visibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", reduce);
    };
  }, []);
  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <button
        className="orbit"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play galaxy" : "Pause galaxy"}
      >
        <svg
          viewBox="0 0 20 20"
          width="16"
          height="16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d={paused ? "M5 2 18 10 5 18Z" : "M4 3h4v14H4zM12 3h4v14h-4z"}
          />
        </svg>
      </button>
    </>
  );
}
