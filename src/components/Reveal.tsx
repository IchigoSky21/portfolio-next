"use client";

import { m, type HTMLMotionProps } from "motion/react";
import { useTilt } from "./tilt";

// Bricks "settle" into place as they scroll into view: a short drop with a small spring
export const settle = {
  hidden: { y: -16 },
  shown: (i: number = 0) => ({
    y: 0,
    transition: { type: "spring" as const, stiffness: 520, damping: 22, mass: 0.7, delay: Math.min(i, 5) * 0.07 },
  }),
};

type Tag = "div" | "article" | "li";

type RevealProps = HTMLMotionProps<"div"> & { as?: Tag; index?: number };

export function Reveal({ as = "div", index = 0, children, ...rest }: RevealProps) {
  const Comp = m[as] as typeof m.div;
  return (
    <Comp
      variants={settle}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -6% 0px" }}
      custom={index}
      {...rest}
    >
      {children}
    </Comp>
  );
}

// A Reveal block that also leans toward the mouse
export function TiltCard({ max, style, ...rest }: RevealProps & { max?: number }) {
  const tilt = useTilt(max);
  return <Reveal {...rest} {...tilt.handlers} style={{ ...style, ...tilt.style }} />;
}
