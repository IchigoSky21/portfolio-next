"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";

// A yellow 2x2 brick that drops in once the hero is out of view
export function ToTop() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <m.button
          type="button"
          className="to-top on"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          initial={reduce ? { opacity: 0 } : { y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1, transition: { type: "spring", stiffness: 500, damping: 16 } }}
          exit={{ y: 24, opacity: 0, transition: { duration: 0.18 } }}
          whileTap={{ y: 3 }}
        >
          ↑
        </m.button>
      )}
    </AnimatePresence>
  );
}
