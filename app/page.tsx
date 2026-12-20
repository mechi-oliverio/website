import { Footer } from "@/components/Footer";
import { SiteNav } from "@/components/SiteNav";
import { Slideshow } from "@/components/Slideshow";
import { homeImages } from "@/content/images";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <Slideshow
        images={homeImages}
        label="Mechi Oliverio, fotografía"
        interval={4000}
        fade={900}
        sizes="100vw"
        preloadFirst
        className={styles.slideshow}
      />
      <div className={styles.overlay}>
        <SiteNav variant="home" />
        <main id="contenido" className={styles.main}>
          <h1 className="visually-hidden">Mechi Oliverio, actriz</h1>
        </main>
        <Footer variant="dark" />
      </div>
    </div>
  );
}
