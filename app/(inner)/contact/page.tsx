import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { contactImage } from "@/content/images";
import { site } from "@/content/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contacto de Mechi Oliverio, actriz: ${site.email}`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" />
      <div className={styles.contact}>
        <a className={styles.email} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <a className={styles.instagram} href={site.instagram} target="_blank" rel="noopener">
          @mechioliverio
        </a>
        <Image
          src={contactImage.src}
          alt="Cuatro retratos en blanco y negro de Mechi Oliverio"
          width={contactImage.width}
          height={contactImage.height}
          sizes="(max-width: 480px) 100vw, 400px"
          className={styles.image}
        />
      </div>
    </>
  );
}
