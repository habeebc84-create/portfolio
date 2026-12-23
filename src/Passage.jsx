import { useEffect, useRef } from "react";

// Fixed geometry keeps the flight reproducible. Two planes move independently
// so the nearer stars clear the viewport faster than the distant ones.
function trails(count, length) {
  return Array.from({ length: count }, (_, i) => {
    const angle = i * 2.399963;
    const distance = 40 + ((i * 173) % 620);
    const x = Math.cos(angle),
      y = Math.sin(angle);
    const streak = length * distance * (0.25 + (i % 7) / 8);
    return `M${(x * distance).toFixed(1)} ${(y * distance).toFixed(1)} l${(x * streak).toFixed(1)} ${(y * streak).toFixed(1)}`;
  }).join(" ");
}
const far = trails(135, 0.05);
const near = trails(72, 0.23);

export default function Passage({ finish }) {
  const overlay = useRef(null);
  useEffect(() => {
    const layer = overlay.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const cancel = (event) => {
      // Following the Enter link itself fires popstate in Chromium.
      if (event.type === "popstate" && location.hash === "#home") return;
      if (event.type === "keydown" && event.key === "Enter") return;
      finish(false);
    };
    // Only the outer flight owns the transition. Its child trails finish earlier.
    const cancelled = (event) => {
      if (event.target === layer) finish(false);
    };
    layer.addEventListener("animationcancel", cancelled);
    const events = [
      "wheel",
      "pointerdown",
      "touchstart",
      "popstate",
      "pagehide",
      "keydown",
    ];
    for (const event of events)
      window.addEventListener(event, cancel, { passive: true });
    media.addEventListener("change", cancel);
    return () => {
      layer.removeEventListener("animationcancel", cancelled);
      for (const event of events) window.removeEventListener(event, cancel);
      media.removeEventListener("change", cancel);
    };
  }, [finish]);

  return (
    <div
      ref={overlay}
      className="passage"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finish(false);
      }}
    >
      <svg viewBox="-500 -500 1000 1000" fill="none" strokeLinecap="round">
        <path d={far} stroke="#a893ff" strokeWidth="1.15" />
        <path d={near} stroke="#eae6ff" strokeWidth=".8" />
      </svg>
    </div>
  );
}
