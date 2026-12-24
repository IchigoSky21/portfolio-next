import Image from "next/image";
import type { CSSProperties } from "react";
import { site, skills } from "@/content/profile";
import type { GitHubData } from "@/lib/github";
import { Plate } from "./Plate";
import { Reveal, TiltCard } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { Headline, ScrollText } from "./Text";

const ABOUT = [
  "I'm studying Software Engineering, with a particular interest in where software development meets artificial intelligence.",
  "I enjoy turning real problems into apps people can actually use, from web utilities and AI-powered apps to machine learning experiments.",
  "My principle is simple: **it doesn't have to be complicated to be useful.**",
];

export function About() {
  return (
    <section id="about">
      <SectionHead
        n={2}
        title="About"
        lead="A little context on who I am, what I'm studying, and the kind of software I want to build."
      />
      <div className="about">
        <ScrollText paragraphs={ABOUT} />

        <TiltCard className="spec" max={5}>
          <div className="spec-title">BINUS University</div>
          <figure className="campus">
            {site.campusPhoto ? (
              <Image src={site.campusPhoto} alt="BINUS University campus" width={900} height={675} sizes="(max-width: 900px) 92vw, 420px" />
            ) : (
              <div className="campus-empty">Campus photo</div>
            )}
          </figure>
        </TiltCard>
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
          <TiltCard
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
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

export function Contact({ github }: { github?: GitHubData | null }) {
  const channels = [
    { label: "GitHub", href: site.github, text: "github.com/IchigoSky21 ↗", external: true },
    { label: "Email", href: `mailto:${site.email}`, text: site.email, external: false },
    { label: "LinkedIn", href: site.linkedin, text: "linkedin.com/in/haposan-emmanuel-tobias ↗", external: true },
  ];
  return (
    <section id="contact">
      <Plate />
      <div className="contact">
        <div>
          <Headline parts={["Let's", { brick: "build" }, "something useful."]} />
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
              {c.label === "GitHub" && github && (
                <small className="gh-activity">
                  {github.publicRepos ? `${github.publicRepos} public repos, ` : ""}
                  {github.totalCommits} commits across the projects above
                </small>
              )}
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
      <Plate />
      <span>© 2026 IchigoSky21</span>
      <span>Built piece by piece with Next.js and Motion.</span>
    </footer>
  );
}
