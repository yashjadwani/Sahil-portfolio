"use client";
import { useEffect } from "react";

/**
 * A cold link to `/#about` (or #work/#experience/#contact) is followed before
 * fonts and the portrait settle, and the page's smooth scroll starts from those
 * stale offsets, so it can land hundreds of pixels past the section. Re-align
 * after load, and again while the smooth fragment scroll is still in flight.
 * Any wheel, touch or key input cancels the remaining attempts.
 */
export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!/^#[a-z-]+$/.test(hash)) return;
    const id = hash.slice(1);
    if (!document.getElementById(id)) return;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    const align = () => {
      if (cancelled) return;
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
    };

    const listen = { passive: true } as AddEventListenerOptions;
    window.addEventListener("wheel", cancel, listen);
    window.addEventListener("touchstart", cancel, listen);
    window.addEventListener("keydown", cancel);

    const timers = [700, 1600, 3000].map((delay) =>
      setTimeout(align, delay)
    );

    const onLoad = () => {
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => requestAnimationFrame(align));
      } else {
        requestAnimationFrame(align);
      }
    };
    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return null;
}
