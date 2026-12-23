"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const SECTIONS = ["home", ...LINKS.map((l) => l.id)];

export function Header() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pinnedUntil = useRef(0);
  const userScrolled = useRef(false);

  // Active section + progress bricks
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(SECTIONS.indexOf(e.target.id));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keep the active link visible in the scrollable nav on phones
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !userScrolled.current || nav.scrollWidth <= nav.clientWidth) return;
    const link = nav.querySelector<HTMLAnchorElement>(`a[href="#${SECTIONS[active]}"]`);
    if (!link) return;
    nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  // Header shadow, hide on scroll down (phones), last section at the bottom
  useEffect(() => {
    let lastY = -1;
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY;
      if (lastY < 0) lastY = y;
      const dy = y - lastY;
      userScrolled.current = true;
      setScrolled(y > 8);
      if (Math.abs(dy) > 6) {
        lastY = y;
        if (window.innerWidth <= 700 && Date.now() > pinnedUntil.current) setHidden(dy > 0 && y > 160);
        else setHidden(false);
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) setActive(SECTIONS.length - 1);
    };
    const handler = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const pin = () => {
    pinnedUntil.current = Date.now() + 1500;
    setHidden(false);
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const current = root.dataset.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    if (!reduce) {
      root.classList.add("theme-anim");
      setTimeout(() => root.classList.remove("theme-anim"), 450);
    }
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <header className={`top${scrolled ? " scrolled" : ""}${hidden ? " hide" : ""}`}>
      <div className="wrap">
        <div className="top-row">
          <a className="brand" href="#home" onClick={pin}>
            <span className="brand-mark" aria-hidden="true" />
            IchigoSky21
          </a>

          <nav className="nav" ref={navRef} aria-label="Main navigation">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={SECTIONS[active] === l.id ? "active" : undefined}
                aria-current={SECTIONS[active] === l.id ? "true" : undefined}
                onClick={pin}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button className="theme" type="button" aria-label="Toggle theme" onClick={toggleTheme}>
            ◐
          </button>
        </div>

        <div className="progress" aria-hidden="true">
          {SECTIONS.map((id, i) => (
            <i key={id} className={i <= active ? "on" : undefined} />
          ))}
        </div>
      </div>
    </header>
  );
}
