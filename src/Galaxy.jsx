import { useEffect, useRef, useState } from "react";

const reduceMotion = "(prefers-reduced-motion: reduce)";

// Paint the star disk once. The browser can rotate the cached layer in
// perspective without projecting and drawing each individual star per frame.
function paintDisk(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const size = (canvas.width = canvas.height = innerWidth < 600 ? 800 : 1280);
  const radius = size / 2;
  ctx.translate(radius, radius);
  let seed = 319;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const normal = () => random() + random() + random() - 1.5;
  const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  haze.addColorStop(0, "#e8ffff");
  haze.addColorStop(0.08, "#70ceff");
  haze.addColorStop(0.26, "#6066cf85");
  haze.addColorStop(0.62, "#403aa142");
  haze.addColorStop(1, "transparent");
  ctx.fillStyle = haze;
  ctx.fillRect(-radius, -radius, size, size);
  ctx.globalCompositeOperation = "lighter";
  const colors = ["#8f8cff", "#949dff", "#66d6ff", "#ffeaff"];
  for (let i = 0; i < 23500; i++) {
    const r = 0.012 + random() ** 0.92 * 0.986;
    const angle =
      Math.log(r) * 1.85 +
      ((i % 4) * Math.PI) / 2 +
      normal() * (i % 5 === 0 ? 3 : 0.39);
    const d = ((0.84 + random() ** 7 * 2.6) * size) / 1100;
    ctx.fillStyle = colors[(i % 7) % 4];
    ctx.globalAlpha = (1 - r ** 3) * (0.48 + random() * 0.52);
    ctx.fillRect(
      Math.cos(angle) * r * radius,
      Math.sin(angle) * r * radius,
      d,
      d,
    );
  }
}

export default function Galaxy() {
  const disk = useRef(null);
  const [paused, setPaused] = useState(() => matchMedia(reduceMotion).matches);
  useEffect(() => {
    const canvas = disk.current;
    let painted = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !painted) {
        paintDisk(canvas);
        painted = true;
      }
      canvas.style.animationPlayState = entry.isIntersecting ? "" : "paused";
    });
    observer.observe(canvas.closest("#home"));
    const media = matchMedia(reduceMotion);
    const stop = () => {
      if (media.matches) setPaused(true);
    };
    media.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", stop);
    };
  }, []);
  return (
    <>
      <div className="sky" aria-hidden="true">
        <div className="spiral">
          <canvas className={paused ? "paused" : ""} ref={disk} />
        </div>
      </div>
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
