import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mechi Oliverio, actriz argentina en Madrid. Experiencia en teatro (Madres, Me lo dijeron mil veces), formación e idiomas.",
  alternates: { canonical: "/about" },
};

const experiencia = [
  ["Madres", "Junio 2023 – actualmente", "Teatro Lara", "Actriz"],
  ["Amor a Primera Call", "Marzo 2024", "", "Actriz & Creadora"],
  ["Me lo dijeron mil veces", "Mayo 2022 – Julio 2023", "Teatro Lara", "Actriz & Ayudante de dirección"],
  ["Stand Up Comedy", "2010 – 2012", "Paseo la Plaza", "Comediante"],
];

const formacion = [
  "Institut Integratiu | Ciclo Formativo de Teatro – Catalina Lladó | Barcelona",
  "CDA 2023 | Taller Lorca en el S.XXI – Consuelo Trujillo | Madrid",
  "CDA 2022-2023 | Taller Mensual Avanzado II – Cristina Segovia & Francisco Olmo | Madrid",
  "CDA 2022 | Taller Instinto y Momento Íntimo – Francisco Olmo | Madrid",
  "CDA 2021 | Taller de Producción Teatral – Gonzalo Santiago | Madrid",
  "CDA 2020-2021 | Taller de Investigación Teatral – Catalina Lladó | Madrid",
  "EOLIA 2018-2021 | Interpretación: iniciación, I, II & II formato lliure. Voz I & II | Barcelona",
  "Paseo la Plaza 2010 | Stand Up | Buenos Aires, Argentina",
  "Jesús María 1999 – 2007 | Teatro extracurricular en castellano e inglés | Buenos Aires, Argentina",
];

const idiomas = [
  ["Castellano", "nativo (Buenos Aires)"],
  ["Inglés", "avanzado"],
  ["Francés", "básico"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" />
      <div className={styles.columns}>
        <div className={styles.text}>
          <p>
            Soy Mechi Oliverio, actriz argentina viviendo en España desde el 2018: 3 años en
            Barcelona y desde entonces en Madrid.
          </p>
          <p>
            Trabajé 10 años en publicidad, liderando proyectos y equipos de trabajo tanto en agencia
            creativa como en agencia de producción. Desde mi llegada a España me estoy formando como
            actriz en distintas escuelas y talleres de interpretación, voz, cuerpo, investigación y
            producción teatral.
          </p>
          <p>
            En 2021 y 2022 formé parte de la compañía de teatro <em>La Piconera</em> como actriz y
            ayudante de dirección de la obra <em>Me lo dijeron mil veces</em> programada en el Teatro
            Lara. Desde el 2023 y al día de hoy formo parte como actriz de la obra de teatro{" "}
            <em>MADRES</em>, actualmente en cartel en el Teatro Lara.
          </p>

          <section className={styles.section}>
            <h2>Experiencia profesional</h2>
            <ul>
              {experiencia.map(([obra, fechas, lugar, rol]) => (
                <li key={obra}>
                  <strong>{obra}</strong> | {fechas}
                  {lugar && ` | ${lugar}`} | {rol}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Formación</h2>
            <ul>
              {formacion.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Idiomas</h2>
            <ul>
              {idiomas.map(([idioma, nivel]) => (
                <li key={idioma}>
                  <strong>{idioma}</strong> – {nivel}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className={styles.media}>
          <video
            className={styles.video}
            src="/video/about.mp4"
            poster="/video/about-poster.webp"
            width={404}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Retrato en vídeo de Mechi Oliverio, en blanco y negro"
          />
        </aside>
      </div>
    </>
  );
}
