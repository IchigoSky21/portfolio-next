"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll } from "motion/react";
import { experience } from "@/content/profile";
import { TiltCard } from "./Reveal";
import { SectionHead } from "./SectionHead";

const COLORS = ["b", "r", "y", "g"];
// Left edge and width of each tower brick, in studs (the tower is 6 studs wide)
const SHAPE = [[0, 6], [1, 4], [0, 4], [2, 4], [1, 4], [2, 2]];

// Wide screens: a small tower next to the timeline gains one brick per entry as you scroll,
// in that entry's colour. Scroll back up and the bricks lift off again.
function Tower({ built }: { built: number }) {
  return (
    <div className="tower" aria-hidden="true">
      <div className="tower-stack">
        {experience.map((e, i) => {
          const [x, w] = SHAPE[i % SHAPE.length];
          const on = i < built;
          return (
            <m.span
              key={e.title}
              className={`brick t ${COLORS[i % 4]}`}
              style={{ left: `${(x / 6) * 100}%`, width: `${(w / 6) * 100}%`, bottom: i * 40 }}
              initial={{ y: -120, opacity: 0 }}
              animate={{ y: on ? 0 : -120, opacity: on ? 1 : 0 }}
              transition={{ y: { type: "spring", stiffness: 360, damping: 17 }, opacity: { duration: 0.15 } }}
            />
          );
        })}
      </div>
      <div className="tower-base" />
    </div>
  );
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.75"] });
  const [built, setBuilt] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setBuilt(Math.min(experience.length, Math.floor(v * experience.length + 0.5))),
  );

  return (
    <section id="experience">
      <SectionHead n={4} title="Experience" lead="My learning journey and the experience I've gained so far." />
      <div className="timeline-row">
        <div className="timeline" ref={ref}>
          {experience.map((e) => (
            <TiltCard as="article" className="timeline-item" key={e.title} max={2}>
              <div className="timeline-date mono">{e.when}</div>
              <div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            </TiltCard>
          ))}
        </div>
        <Tower built={built} />
      </div>
    </section>
  );
}
