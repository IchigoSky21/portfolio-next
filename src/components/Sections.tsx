import Image from "next/image";
import type { CSSProperties } from "react";
import { experience, site, skills } from "@/content/profile";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function About() {
  return (
    <section id="about">
      <SectionHead
        n={2}
        title="About"
        lead="A little context on who I am, what I'm studying, and the kind of software I want to build."
      />
      <div className="about">
        <div>
          <p>I&apos;m studying Software Engineering, with a particular interest in where software development meets artificial intelligence.</p>
          <p>
            I enjoy turning real problems into apps people can actually use, from web utilities and AI-powered apps to
            machine learning experiments.
          </p>
          <p>
            My principle is simple: <strong>it doesn&apos;t have to be complicated to be useful.</strong>
          </p>
        </div>

        <Reveal className="spec">
          <div className="spec-title">BINUS University</div>
          <figure className="campus">
            {site.campusPhoto ? (
              <Image src={site.campusPhoto} alt="BINUS University campus" width={900} height={675} sizes="(max-width: 900px) 92vw, 420px" />
            ) : (
              <div className="campus-empty">Campus photo</div>
            )}
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <SectionHead n={4} title="Experience" lead="My learning journey and the experience I've gained so far." />
      <div className="timeline">
        {experience.map((e, i) => (
          <Reveal as="article" className="timeline-item" key={e.title} index={i}>
            <div className="timeline-date mono">{e.when}</div>
            <div>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <SectionHead n={6} title="Skills" lead="Technologies I've used hands-on in the projects above." />
      <div className="skills">
        {skills.map((s, i) => (
          <Reveal
            className="skill-group"
            key={s.group}
            index={i}
            style={{ "--c": `var(--${s.color})`, "--on": `var(--on-${s.color})` } as CSSProperties}
          >
            <h3>{s.group}</h3>
            <ul>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const channels = [
    { label: "GitHub", href: site.github, text: "github.com/IchigoSky21 ↗", external: true },
    { label: "Email", href: `mailto:${site.email}`, text: site.email, external: false },
    { label: "LinkedIn", href: site.linkedin, text: "linkedin.com/in/haposan-emmanuel-tobias ↗", external: true },
  ];
  return (
    <section id="contact">
      <div className="plate" aria-hidden="true" />
      <div className="contact">
        <div>
          <h2>
            Let&apos;s <span className="hl">build</span> something useful.
          </h2>
          <p className="lead" style={{ marginTop: 25 }}>
            Open to internships, project collaboration, and conversations about software engineering and AI.
          </p>
        </div>
        <div className="channels">
          {channels.map((c, i) => (
            <Reveal className="channel" key={c.label} index={i}>
              <span className="mono">{c.label}</span>
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener" } : {})}>
                {c.text}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap mono">
      <div className="plate" aria-hidden="true" />
      <span>© 2026 IchigoSky21</span>
      <span>Built piece by piece with Next.js and Motion.</span>
    </footer>
  );
}
