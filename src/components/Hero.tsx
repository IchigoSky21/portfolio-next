"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { m, useReducedMotion } from "motion/react";
import { site } from "@/content/profile";
import { useFinePointer } from "./tilt";

type Color = "r" | "y" | "b" | "g";
const PALETTE: Color[] = ["r", "y", "b", "g"];

// The frame around the photo. Bottom row lands first, then the sides, then the top.
const BRICKS: { color: Color; len?: number; col?: number; row?: number; studs?: boolean; delay: number }[] = [
  { color: "r", len: 2, studs: true, delay: 1.0 },
  { color: "y", len: 2, studs: true, delay: 1.06 },
  { color: "b", len: 2, studs: true, delay: 1.12 },
  { color: "g", col: 1, row: 2, delay: 0.62 },
  { color: "y", col: 1, row: 4, delay: 0.44 },
  { color: "b", col: 6, row: 2, delay: 0.68 },
  { color: "r", col: 6, row: 4, delay: 0.5 },
  { color: "b", len: 1, delay: 0.22 },
  { color: "r", len: 3, delay: 0.16 },
  { color: "g", len: 2, delay: 0.28 },
];

function Brick({ b, fine }: { b: (typeof BRICKS)[number]; fine: boolean }) {
  const reduce = useReducedMotion();
  const [color, setColor] = useState<Color>(b.color);

  const side = b.col !== undefined;
  const style = (side ? { "--col": b.col, "--row": b.row } : { "--len": b.len }) as unknown as CSSProperties;

  // Declarative on purpose: Motion's features load after the page, and a start() call made
  // before that would be lost, leaving the brick invisible.
  const [taps, setTaps] = useState(0);
  const land = {
    y: 0,
    opacity: 1,
    transition: {
      y: { type: "spring" as const, stiffness: 420, damping: 15, mass: 0.9, delay: b.delay },
      opacity: { duration: 0.12, delay: b.delay },
    },
  };
  // Tiny height change per tap so every tap counts as a new animation
  const hop = { y: [0, -9 - (taps % 2) * 0.1, 2, 0], opacity: 1, transition: { duration: 0.34, ease: "easeOut" as const } };

  // Tap: swap colour and give a small hop, like pressing a real brick
  const onTap = () => {
    setColor((c) => PALETTE[(PALETTE.indexOf(c) + 1) % PALETTE.length]);
    setTaps((n) => n + 1);
  };

  return (
    <m.span
      aria-hidden="true"
      className={`brick ${color}${b.studs ? " t" : ""}${side ? " side" : ""}`}
      style={style}
      initial={reduce ? false : { y: -150, opacity: 0 }}
      animate={taps && !reduce ? hop : land}
      onTap={onTap}
      tabIndex={-1}
      drag={fine && !reduce}
      dragSnapToOrigin
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 520, bounceDamping: 18 }}
      whileDrag={{ scale: 1.06, zIndex: 5, cursor: "grabbing" }}
    />
  );
}

// Buttons lean toward the mouse when it comes close (mouse only)
function useMagnet<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    let mx = 0;
    let my = 0;
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const pull = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const tx = parseFloat(el.style.getPropertyValue("--mx")) || 0;
      const ty = parseFloat(el.style.getPropertyValue("--my")) || 0;
      const dx = mx - (r.left + r.width / 2 - tx);
      const dy = my - (r.top + r.height / 2 - ty);
      const near = Math.abs(dx) < r.width / 2 + 70 && Math.abs(dy) < r.height / 2 + 50;
      el.style.setProperty("--mx", (near ? clamp(dx * 0.22, 9) : 0).toFixed(1) + "px");
      el.style.setProperty("--my", (near ? clamp(dy * 0.22, 7) : 0).toFixed(1) + "px");
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(pull);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return ref;
}

// Headline words rise in turn. CSS only, so the first screen never waits for JavaScript.
function Words({ text, from }: { text: string; from: number }) {
  return text.split(" ").map((w, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="w">
        <span className="wi" style={{ animationDelay: `${(from + i) * 0.08}s` }}>
          {w}
        </span>
      </span>
    </Fragment>
  ));
}

export function Hero() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const magnetOn = fine && !reduce;
  const primary = useMagnet<HTMLAnchorElement>(magnetOn);
  const secondary = useMagnet<HTMLAnchorElement>(magnetOn);

  return (
    <section className="hero" id="home" style={{ borderTop: 0 }}>
      <div>
        <h1>
          <Words text="Building" from={0} /> <span className="hl">software</span> <Words text="piece by piece." from={2} />
        </h1>

        <p className="hero-copy">
          I&apos;m <strong>Emmanuel / IchigoSky21</strong>, a Software Engineering student building web apps and Machine
          Learning projects around one simple idea: <strong>useful, clear, and comfortable to use.</strong>
        </p>

        <div className="cta">
          <a className="btn primary" href="#projects" ref={primary}>
            View projects →
          </a>
          <a className="btn" href="#contact" ref={secondary}>
            Let&apos;s connect
          </a>
        </div>
      </div>

      <aside className="hero-card">
        <span className="step">1</span>

        <div className="build frame">
          {BRICKS.slice(0, 7).map((b, i) => (
            <Brick key={i} b={b} fine={fine} />
          ))}

          <m.figure
            className="photo"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.85 }}
          >
            {site.photo ? (
              <Image src={site.photo} alt="Photo of Emmanuel" width={600} height={600} preload sizes="220px" />
            ) : (
              <div className="photo-empty" aria-label="Photo placeholder">
                E
              </div>
            )}
          </m.figure>

          {BRICKS.slice(7).map((b, i) => (
            <Brick key={i + 7} b={b} fine={fine} />
          ))}
        </div>

        <div className="hero-note">
          <strong>My building blocks</strong>
          Web · ML · Computer Vision · NLP
        </div>
      </aside>
    </section>
  );
}
