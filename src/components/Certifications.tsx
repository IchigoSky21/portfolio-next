"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { credentials, type Credential } from "@/content/profile";
import { Modal } from "./Modal";
import { TiltCard } from "./Reveal";
import { SectionHead } from "./SectionHead";

const monthYear = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function Credentials() {
  const [open, setOpen] = useState<Credential | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="credentials">
      <SectionHead
        n={5}
        title="Credentials"
        lead="Certificates I have earned so far. More will be added as I keep learning."
      />

      <LayoutGroup>
        <div className="certs">
          {credentials.map((c, i) => (
            <TiltCard as="article" className="cert" key={c.title} index={i}>
              <m.button
                type="button"
                layoutId={`cert-${c.image}`}
                className="cert-shot"
                aria-label={`View ${c.title} certificate larger`}
                aria-haspopup="dialog"
                onClick={() => setOpen(c)}
                style={{ borderRadius: 5 }}
              >
                <Image src={c.image} alt={`${c.title} certificate`} width={c.width} height={c.height} sizes="(max-width: 700px) 92vw, 280px" />
              </m.button>
              <div className="cert-meta mono">
                <span>{c.issuer}</span>
                <time dateTime={c.date}>{monthYear(c.date)}</time>
              </div>
              <h3>{c.title}</h3>
              {c.verify && (
                <div className="project-actions">
                  <a className="small-btn" href={c.verify} target="_blank" rel="noopener">
                    Verify
                  </a>
                </div>
              )}
            </TiltCard>
          ))}
        </div>

        <AnimatePresence>
          {open && (
            <Modal key={open.image} layoutId={`cert-${open.image}`} label={open.title} heading={open.title} wide onClose={close}>
              <Image src={open.image} alt={`${open.title} certificate`} width={open.width} height={open.height} quality={85} loading="eager" sizes="(max-width: 1100px) 96vw, 1100px" />
            </Modal>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
