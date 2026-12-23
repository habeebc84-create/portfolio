import { useEffect, useRef } from "react";

const reduced = "(prefers-reduced-motion: reduce)";

// Observe each list independently so changing the project filter cannot
// cancel a reveal in the introduction or the certificate gallery.
export function useReveals(selector, revision) {
  const previous = useRef(revision);
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const updated = revision !== previous.current;
    previous.current = revision;
    const preference = matchMedia(reduced);
    const active = new Set();
    const stop = () => active.forEach((animation) => animation.cancel());
    preference.addEventListener("change", stop);

    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const {
        target,
        isIntersecting,
        boundingClientRect: box,
      } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        // Keep deep links and keyboard targets readable. The Enter sequence
        // already animates the intro and should never compete with this one.
        if (
          preference.matches ||
          target.matches(":focus-within") ||
          (!updated && box.top < innerHeight * 0.55) ||
          (target.closest("#home") && document.querySelector(".passage"))
        )
          continue;
        const animation = target.animate(
          [
            {
              opacity: updated ? 0.62 : 0.35,
              translate: updated ? "0 9px" : "0 18px",
            },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: updated ? 290 : 440,
            delay: Math.min(order++, 3) * 45,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "backwards",
          },
        );
        active.add(animation);
        animation.onfinish = animation.oncancel = () =>
          active.delete(animation);
      }
    });
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stop);
      stop();
    };
  }, [selector, revision]);
}

// Use the actual section positions, since scrolling by hand doesn't update
// the URL and filtering a gallery can move the sections below it.
export function useSectionIndicator(nav) {
  useEffect(() => {
    const links = Array.from(
      nav.current.querySelectorAll("a[href^='#']"),
      (link) => ({
        link,
        section: document.getElementById(link.hash.slice(1)),
      }),
    )
      .filter((item) => item.section)
      .reverse();
    let current, frame;
    function update() {
      frame = null;
      const end =
        Math.ceil(scrollY + innerHeight) >=
        document.documentElement.scrollHeight - 1;
      const cutoff =
        nav.current.offsetHeight + Math.min(innerHeight * 0.25, 190);
      const active = end
        ? links[0]
        : links.find(
            (item) => item.section.getBoundingClientRect().top <= cutoff,
          );
      if (current === active) return;
      current?.link.removeAttribute("aria-current");
      active?.link.setAttribute("aria-current", "location");
      current = active;
    }
    function schedule() {
      if (frame == null) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
      current?.link.removeAttribute("aria-current");
    };
  }, [nav]);
}

// Coalesce pointer samples into one layout read per frame, even on high-polling mice.
const pending = new WeakMap();
export function resetTilt(event) {
  const el = event.currentTarget;
  cancelAnimationFrame(pending.get(el));
  pending.delete(el);
  event.currentTarget.style.removeProperty("--tilt");
  event.currentTarget.style.removeProperty("--light");
}

export function tiltCover(event) {
  if (event.pointerType !== "mouse" || matchMedia(reduced).matches) return;
  const { currentTarget: el, clientX, clientY } = event;
  cancelAnimationFrame(pending.get(el));
  pending.set(
    el,
    requestAnimationFrame(() => {
      pending.delete(el);
      if (!el.isConnected) return;
      // The card's own bounds change during rotation, so use its stable grid cell.
      const box = el.parentElement.getBoundingClientRect();
      const x = (clientX - box.left) / box.width - 0.5;
      const y = (clientY - box.top) / box.height - 0.5;
      el.style.setProperty(
        "--tilt",
        `rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`,
      );
      el.style.setProperty(
        "--light",
        `${(x + 0.5) * 100}% ${(y + 0.5) * 100}%`,
      );
    }),
  );
}
