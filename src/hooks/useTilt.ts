import { useRef, type PointerEvent } from "react";

const MAX_TILT_DEG = 9;

/** Leans an element towards the mouse through CSS variables, without re-rendering. */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const onPointerMove = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--tilt-x", `${(0.5 - y) * MAX_TILT_DEG * 2}deg`);
    el.style.setProperty("--tilt-y", `${(x - 0.5) * MAX_TILT_DEG * 2}deg`);
    el.style.setProperty("--shine-x", `${x * 100}%`);
    el.style.setProperty("--shine-y", `${y * 100}%`);
  };

  const onPointerLeave = () => {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-y", "0deg");
  };

  return { ref, onPointerMove, onPointerLeave };
}
