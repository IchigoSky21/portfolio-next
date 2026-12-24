"use client";

import { Fragment, useMemo, useRef, useState, type ReactNode } from "react";
import { m, useMotionValueEvent, useScroll } from "motion/react";

// A headline is a list of parts: plain text, or { brick: "word" } for a word on its own brick
export type HeadlinePart = string | { brick: string };

const rise = {
  hidden: { y: "115%" },
  shown: (i: number) => ({ y: 0, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] as const, delay: i * 0.07 } }),
};
const drop = {
  hidden: { y: -70, opacity: 0 },
  shown: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { y: { type: "spring" as const, stiffness: 420, damping: 16, delay: i * 0.07 }, opacity: { duration: 0.12, delay: i * 0.07 } },
  }),
};

// Words rise from behind an edge, one after another; brick words drop in and land.
// Plays once, when the headline scrolls into view.
export function Headline({ as = "h2", parts }: { as?: "h2" | "h3"; parts: HeadlinePart[] }) {
  const Comp = m[as];
  const tokens = parts.flatMap((p): HeadlinePart[] => (typeof p === "string" ? p.split(" ").filter(Boolean) : [p]));
  return (
    <Comp initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      {tokens.map((t, i) => (
        <Fragment key={i}>
          {typeof t === "string" ? (
            <span className="w">
              <m.span className="wi" variants={rise} custom={i}>
                {t}
              </m.span>
            </span>
          ) : (
            <m.span className="hl wi" variants={drop} custom={i}>
              {t.brick}
            </m.span>
          )}{" "}
        </Fragment>
      ))}
    </Comp>
  );
}

// Paragraphs that light up word by word as you scroll. Words wait in the muted text colour,
// so everything stays readable from the start. Wrap a phrase in ** ** to make it bold.
export function ScrollText({ paragraphs }: { paragraphs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const [lit, setLit] = useState(0);

  const { nodes, total } = useMemo(() => {
    let n = 0;
    const nodes = paragraphs.map((p) =>
      p.split("**").map((chunk, c) => ({ bold: c % 2 === 1, words: chunk.split(/(\s+)/).map((w) => ({ w, i: w.trim() ? n++ : -1 })) })),
    );
    return { nodes, total: n };
  }, [paragraphs]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setLit(Math.round(v * total)));

  return (
    <div ref={ref} className="scroll-text">
      {nodes.map((chunks, k) => (
        <p key={k}>
          {chunks.map((c, j) => {
            const words: ReactNode = c.words.map(({ w, i }, x) =>
              i < 0 ? w : (
                <span key={x} className={i < lit ? "lit" : undefined}>
                  {w}
                </span>
              ),
            );
            return c.bold ? <strong key={j}>{words}</strong> : <Fragment key={j}>{words}</Fragment>;
          })}
        </p>
      ))}
    </div>
  );
}
