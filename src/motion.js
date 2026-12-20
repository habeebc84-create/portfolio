import { useEffect, useRef } from "react";

export function useReveals(filter) {
  const seen = useRef(new WeakSet());
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Set();
    const stop = () => active.forEach((animation) => animation.cancel());
    preference.addEventListener("change", stop);

    // Animate on arrival only. Content stays readable without the observer.
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        seen.current.add(target);
        if (preference.matches || target.matches(":focus-within")) continue;
        const animation = target.animate(
          [
            { opacity: 0, transform: "translateY(26px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 620,
            delay: Math.min(order++, 4) * 65,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "backwards",
          },
        );
        active.add(animation);
        animation.onfinish = animation.oncancel = () =>
          active.delete(animation);
      }
    });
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
