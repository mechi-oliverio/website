"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./ShowMore.module.css";

/**
 * Hides its children behind a "Ver más" button. The content stays in the
 * HTML (search engines read it); it is only hidden until opened.
 */
export function ShowMore({ children, label = "Ver más" }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <div id={id} hidden={!open} className={styles.content}>
        {children}
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.button}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Ver menos" : label}
        </button>
      </div>
    </>
  );
}
