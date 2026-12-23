"use client";

import Image from "next/image";
import { useCallback, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, LayoutGroup, m, useReducedMotion, useSpring } from "motion/react";
import { FILTERS, PROJECT_LIMIT, projects, type Category, type Project } from "@/content/projects";
import { Modal } from "./Modal";
import { SectionHead } from "./SectionHead";
import { useFinePointer } from "./Hero";

// Cards get different widths and the seams shift row by row, like brickwork (wide screens only)
const SPANS = [7, 5, 5, 7];
const spanFor = (i: number, count: number) => (i === count - 1 && i % 2 === 0 ? 7 : SPANS[i % 4]);

const spring = { type: "spring" as const, stiffness: 420, damping: 32 };

function Card({
  p,
  number,
  span,
  index,
  tilt,
  onOpen,
}: {
  p: Project;
  number: number;
  span: number;
  index: number;
  tilt: boolean;
  onOpen: (p: Project) => void;
}) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 260, damping: 20 });
  const ry = useSpring(0, { stiffness: 260, damping: 20 });
  const ref = useRef<HTMLElement>(null);

  // Mouse-only tilt toward the pointer
  const onMove = (e: PointerEvent) => {
    if (!tilt || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 4);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <m.article
      ref={ref}
      layout={!reduce}
      layoutId={`card-${p.slug}`}
      className="project has-detail"
      data-category={p.category}
      style={{ "--span": span, rotateX: rx, rotateY: ry, transformPerspective: 900, borderRadius: 8 } as CSSProperties}
      initial={reduce ? false : { y: -16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
      transition={{ ...spring, delay: Math.min(index, 5) * 0.05 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("a,button")) onOpen(p);
      }}
    >
      <div className="project-top mono">
        <span className="project-kind">{p.kind}</span>
        <span>{String(number).padStart(2, "0")}</span>
      </div>

      {p.image && (
        <figure className="shot">
          <Image src={p.image} alt={`Screenshot of ${p.title}`} width={1000} height={500} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 560px" />
        </figure>
      )}

      <h3>{p.title}</h3>
      <p>{p.summary}</p>

      <ul className="tags">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-actions">
        <button type="button" className="small-btn" aria-haspopup="dialog" onClick={() => onOpen(p)}>
          Details
        </button>
      </div>
    </m.article>
  );
}

export function Projects() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const [category, setCategory] = useState<"all" | Category>("all");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const matching = useMemo(() => projects.filter((p) => category === "all" || p.category === category), [category]);
  const visible = expanded ? matching : matching.slice(0, PROJECT_LIMIT);
  const extra = Math.max(0, matching.length - PROJECT_LIMIT);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="projects">
      <SectionHead n={3} title="Projects" lead="A few projects that best represent what I'm building and learning." />

      <div className="filters" role="group" aria-label="Project filters">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter${category === f.id ? " active" : ""}`}
            aria-pressed={category === f.id}
            onClick={() => setCategory(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <LayoutGroup>
        <div className="projects" id="projectGrid" ref={gridRef}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <Card
                key={p.slug}
                p={p}
                number={projects.indexOf(p) + 1}
                span={spanFor(i, visible.length)}
                index={i}
                tilt={fine && !reduce && !open}
                onOpen={setOpen}
              />
            ))}
          </AnimatePresence>
        </div>

        {extra > 0 && (
          <div className="more">
            <button
              type="button"
              className="small-btn more-btn"
              aria-controls="projectGrid"
              aria-expanded={expanded}
              onClick={() => {
                setExpanded((v) => !v);
                if (expanded) gridRef.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
              }}
            >
              {expanded ? "Show fewer projects" : `Show more projects (${extra})`}
            </button>
          </div>
        )}

        <AnimatePresence>
          {open && (
            <Modal key={open.slug} layoutId={`card-${open.slug}`} label={open.kind} heading={open.title} category={open.category} onClose={close}>
              {open.image && (
                <figure className="shot">
                  <Image src={open.image} alt={`Screenshot of ${open.title}`} width={1000} height={500} loading="eager" sizes="(max-width: 700px) 92vw, 600px" />
                </figure>
              )}
              <h3>{open.title}</h3>
              <p>{open.detail.about}</p>
              {open.detail.highlights && (
                <>
                  <h4>Highlights</h4>
                  <ul>
                    {open.detail.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </>
              )}
              {open.detail.role && (
                <>
                  <h4>My role</h4>
                  <p>{open.detail.role}</p>
                </>
              )}
              <ul className="tags">
                {open.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {(open.demo || open.repo) && (
                <div className="project-actions">
                  {open.demo && (
                    <a className="small-btn primary" href={open.demo} target="_blank" rel="noopener">
                      Live Demo
                    </a>
                  )}
                  {open.repo && (
                    <a className="small-btn" href={open.repo} target="_blank" rel="noopener">
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </Modal>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
