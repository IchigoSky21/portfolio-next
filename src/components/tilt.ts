"use client";

import { useCallback, useEffect, useState, type PointerEvent } from "react";
import { useReducedMotion, useSpring } from "motion/react";

// True only for devices with a real mouse or trackpad
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover:hover) and (pointer:fine)");
    const on = () => setFine(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return fine;
}

// Cards lean toward the mouse. `max` is the strongest lean in degrees; wide cards should use less.
// Off on touch screens and with "reduce motion".
export function useTilt(max = 7) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const on = fine && !reduce;
  const rotateX = useSpring(0, { stiffness: 260, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 260, damping: 20 });

  const reset = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (!on || e.pointerType !== "mouse" || e.buttons) return;
      const r = e.currentTarget.getBoundingClientRect();
      rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
      rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max * 0.7);
    },
    [on, max, rotateX, rotateY],
  );

  return {
    style: { rotateX, rotateY, transformPerspective: 900 },
    // Pressing flattens the card, so pop-ups open from a straight one
    handlers: { onPointerMove, onPointerLeave: reset, onPointerDown: reset },
  };
}
