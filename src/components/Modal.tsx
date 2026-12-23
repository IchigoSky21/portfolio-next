"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { m } from "motion/react";

// A pop-up that grows out of the element with the same layoutId (a card or a thumbnail)
// and shrinks back into it when closed. Esc, the ✕ button, or a click outside closes it.
export function Modal({
  layoutId,
  label,
  heading,
  category,
  wide,
  onClose,
  children,
}: {
  layoutId: string;
  label: string;
  heading: string;
  category?: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.classList.add("lock");
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Keep Tab inside the pop-up
      if (e.key === "Tab") {
        const box = closeRef.current?.closest(".dlg");
        const items = box?.querySelectorAll<HTMLElement>("a[href],button");
        if (!items || !items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.classList.remove("lock");
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="modal" role="presentation">
      <m.div
        className="modal-bg"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      <m.div
        layoutId={layoutId}
        className={`dlg${wide ? " zoom" : ""}`}
        data-category={category}
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
        style={{ borderRadius: 8 }}
      >
        <div className="dlg-top mono">
          <span>{label}</span>
          <button ref={closeRef} className="dlg-close" type="button" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        <m.div
          className="dlg-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.12, duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
        >
          {children}
        </m.div>
      </m.div>
    </div>
  );
}
