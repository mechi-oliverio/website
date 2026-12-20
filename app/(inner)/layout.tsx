import { Footer } from "@/components/Footer";
import { SiteNav } from "@/components/SiteNav";
import styles from "./layout.module.css";

/** Template shared by every page except the portada: header bar, content, footer. */
export default function InnerLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav variant="bar" />
      <main id="contenido" className={styles.main}>
        {children}
      </main>
      <Footer />
    </>
  );
}
