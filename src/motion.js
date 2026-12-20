import { useEffect, useRef } from "react";

export function useReveals(filter) {
  const seen = useRef(new WeakSet());
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Set();
    const stop = () => active.forEach((animation) => animation.cancel());
    preference.addEventListener("change", stop);

    // Animate on arrival only. Content stays readable without the observer.
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          seen.current.add(target);
          // Already visible content should never blink out on reload,
          // history navigation or a fast jump to a section.
          if (
            preference.matches ||
            boundingClientRect.top < innerHeight * 0.55 ||
            target.matches(":focus-within")
          )
            continue;
          const animation = target.animate(
            [
              { opacity: 0.35, transform: "translateY(16px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 400,
              delay: Math.min(order++, 2) * 40,
              easing: "cubic-bezier(.2,.8,.2,1)",
              fill: "backwards",
            },
          );
          active.add(animation);
          animation.onfinish = animation.oncancel = () =>
            active.delete(animation);
        }
      },
      { rootMargin: "0px 0px 80px" },
    );
    document
      .querySelectorAll(".heading, article, .split > *, footer .wrap")
      .forEach((el) => {
        if (!seen.current.has(el)) observer.observe(el);
      });
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stop);
      stop();
    };
  }, [filter]);
}

export function tiltCover(event) {
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  el.style.setProperty(
    "--tilt",
    "rotateX(" + -y * 9 + "deg) rotateY(" + x * 9 + "deg)",
  );
  el.style.setProperty(
    "--light",
    (x + 0.5) * 100 + "% " + (y + 0.5) * 100 + "%",
  );
}
