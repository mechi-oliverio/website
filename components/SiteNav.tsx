"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import styles from "./SiteNav.module.css";

/**
 * The site header: logo, menu and (below 1024px) a hamburger that opens the
 * menu full screen. "home" lays it over the portada slideshow; "bar" is the
 * compact header of the inner pages.
 */
export function SiteNav({ variant }: { variant: "home" | "bar" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  const close = () => {
    setOpen(false);
    setProjectsOpen(false);
  };

  // Escape closes the menu; a click outside closes the Projects dropdown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setProjectsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // No page scroll behind the full-screen menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header ref={rootRef} className={`${styles.header} ${styles[variant]}`} data-open={open}>
      <Link href="/" className={styles.logo} onClick={close}>
        <span>Mechi</span> <span>Oliverio</span>
      </Link>

      <button
        type="button"
        className={styles.burger}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="visually-hidden">{open ? "Cerrar menú" : "Abrir menú"}</span>
        <span className={styles.burgerLines} aria-hidden="true" />
      </button>

      <nav id="site-menu" className={styles.nav} aria-label="Menú principal">
        <ul className={styles.menu}>
          {nav.map((item) =>
            item.children ? (
              <li key={item.href} className={styles.hasChildren} data-open={projectsOpen}>
                <button
                  type="button"
                  className={styles.link}
                  aria-expanded={projectsOpen}
                  aria-controls="menu-projects"
                  data-current={isCurrent(item.href)}
                  onClick={() => setProjectsOpen((o) => !o)}
                >
                  {item.label}
                  <span className={styles.caret} aria-hidden="true" />
                </button>
                <ul id="menu-projects" className={styles.submenu}>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={styles.sublink}
                        aria-current={pathname === child.href ? "page" : undefined}
                        onClick={close}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <a className={styles.menuInstagram} href={site.instagram} target="_blank" rel="noopener">
          Instagram
        </a>
      </nav>
    </header>
  );
}
