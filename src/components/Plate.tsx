"use client";

import { m } from "motion/react";

// The thin baseplate between sections. It is laid across the page stud by stud.
export function Plate() {
  return (
    <m.div
      className="plate"
      aria-hidden="true"
      initial={{ clipPath: "inset(-10px 100% -8px 0%)" }}
      whileInView={{ clipPath: "inset(-10px 0% -8px 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: [0.3, 0.1, 0.2, 1] }}
    />
  );
}
