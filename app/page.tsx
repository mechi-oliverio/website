import Image from "next/image";
import { LoopVideo } from "@/components/LoopVideo";
import { Photos } from "@/components/Photos";
import { RichText } from "@/components/RichText";
import { ShowMore } from "@/components/ShowMore";
import { Slideshow } from "@/components/Slideshow";
import { YouTube } from "@/components/YouTube";
import { about } from "@/content/about";
import { homeImages, photoImages } from "@/content/images";
import { amorAPrimeraCall, plays, reel, type Play, type Video } from "@/content/projects";
import { site } from "@/content/site";
import styles from "./page.module.css";

/** The whole site: one page, top to bottom. */
export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <VideoSection video={reel} number="01" />
        <AboutSection />
        <VideoSection video={amorAPrimeraCall} number="03" eyebrow="Proyecto" />

        <section id="photos" className={styles.section} aria-labelledby="photos-title">
          <div className={styles.container}>
            {/* No visible title here; screen readers still get one. */}
            <h2 id="photos-title" className="visually-hidden">
              Photos
            </h2>
            <div className="reveal">
              <Photos images={photoImages} label="Mechi Oliverio, fotografía" layout="grid" initial={10} />
            </div>
          </div>
        </section>

        <section id="teatro" className={`${styles.section} ${styles.alt}`} aria-labelledby="teatro-title">
          <div className={styles.container}>
            <SectionTitle id="teatro-title" number="04" title="Teatro" />
          </div>
          {plays.map((play, i) => (
            <PlayBlock key={play.id} play={play} flip={i % 2 === 1} />
          ))}
        </section>
      </main>
      <ContactFooter />
    </>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <Slideshow
        images={homeImages}
        label="Mechi Oliverio, fotografía"
        sizes="100vw"
        className={styles.heroSlides}
      />
      <div className={styles.heroText}>
        <h1 className={styles.heroName}>
          <span>Mechi</span> <span>Oliverio</span>
        </h1>
        <p className={styles.heroRole}>{site.role}</p>
      </div>
      <a href="#reel" className={styles.scrollCue}>
        <span className="visually-hidden">Ir al reel</span>
        <span aria-hidden="true" />
      </a>
    </header>
  );
}

function SectionTitle({ id, number, title, eyebrow }: { id: string; number: string; title: string; eyebrow?: string }) {
  return (
    <div className={`${styles.heading} reveal`}>
      <p className={styles.eyebrow}>
        <span>{number}</span>
        {eyebrow && <span>{eyebrow}</span>}
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.container}>
        <SectionTitle id="about-title" number="02" title="About" />
        <div className={styles.aboutGrid}>
          <div className={`${styles.aboutText} reveal`}>
            {about.intro.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}

            <ShowMore>
              <div className={styles.cv}>
                <section aria-labelledby="experiencia-title">
                  <h3 id="experiencia-title">Experiencia profesional</h3>
                  <ul>
                    {about.experiencia.map((item) => (
                      <li key={item.obra}>
                        <strong>{item.obra}</strong>
                        <span>{[item.fechas, item.lugar, item.rol].filter(Boolean).join(" · ")}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="formacion-title">
                  <h3 id="formacion-title">Formación</h3>
                  <ul>
                    {about.formacion.map((item) => (
                      <li key={item.donde + item.que}>
                        <strong>{item.donde}</strong>
                        <span>
                          {item.que} · {item.lugar}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="idiomas-title">
                  <h3 id="idiomas-title">Idiomas</h3>
                  <ul>
                    {about.idiomas.map((item) => (
                      <li key={item.idioma}>
                        <strong>{item.idioma}</strong>
                        <span>{item.nivel}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </ShowMore>
          </div>
          <div className={`${styles.aboutMedia} reveal`}>
            <LoopVideo {...about.video} className={styles.aboutVideo} />
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoSection({ video, number, eyebrow }: { video: Video; number: string; eyebrow?: string }) {
  const titleId = `${video.id}-title`;
  return (
    <section id={video.id} className={styles.section} aria-labelledby={titleId}>
      <div className={styles.container}>
        <SectionTitle id={titleId} number={number} title={video.title} eyebrow={eyebrow} />
        <div className={`${styles.video} reveal`}>
          <YouTube id={video.youtubeId} title={video.title} />
        </div>
        <dl className={styles.credits}>
          {video.credits.map((credit) => (
            <div key={credit.role}>
              <dt>{credit.role}</dt>
              <dd>
                <RichText text={credit.names} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function PlayBlock({ play, flip }: { play: Play; flip: boolean }) {
  return (
    <article id={play.id} className={styles.play} aria-labelledby={`${play.id}-title`}>
      <div className={`${styles.container} ${styles.playGrid} ${flip ? styles.flip : ""}`}>
        <div className={`${styles.poster} reveal`}>
          <Image
            src={play.poster.src}
            alt={`Cartel de ${play.title}`}
            width={play.poster.width}
            height={play.poster.height}
            sizes="(max-width: 900px) 80vw, 460px"
          />
        </div>
        <div className={`${styles.playText} reveal`}>
          <h3 id={`${play.id}-title`} className={styles.playTitle}>
            {play.title}
          </h3>
          {play.synopsis.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
          <p>
            <a className={styles.handle} href={play.instagram.url} target="_blank" rel="noopener">
              {play.instagram.handle}
            </a>
          </p>
          <div className={styles.groups}>
            {play.creditGroups.map((group) => (
              <div key={group.title}>
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={`${styles.strip} reveal`}>
        <Photos images={play.photos} label={`${play.title}, foto`} layout="strip" />
      </div>
    </article>
  );
}

function ContactFooter() {
  return (
    <footer id="contact" className={styles.footer} aria-labelledby="contact-title">
      <p className={styles.eyebrow}>
        <span>05</span>
      </p>
      <h2 id="contact-title" className={styles.footerTitle}>
        Contact
      </h2>
      <a className={styles.email} href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <a className={styles.footerLink} href={site.instagram.url} target="_blank" rel="noopener">
        Instagram {site.instagram.handle}
      </a>
      <p className={styles.rights}>© {site.name}. All Rights Reserved.</p>
    </footer>
  );
}
