import Link from "next/link";
import styles from "./PageHeader.module.css";

/** Title of an inner page, with a link back to the portada. */
export function PageHeader({ title }: { title: string }) {
  return (
    <div className={styles.header}>
      <Link href="/" className={styles.back}>
        <span aria-hidden="true">‹</span> Inicio
      </Link>
      <h1 className={styles.title}>{title}</h1>
    </div>
  );
}
