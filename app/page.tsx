import Image from "next/image";
import { LoopVideo } from "@/components/LoopVideo";
import { Photos } from "@/components/Photos";
import { RichText } from "@/components/RichText";
import { ShowMore } from "@/components/ShowMore";
import { Slideshow } from "@/components/Slideshow";
import { YouTube } from "@/components/YouTube";
import { about } from "@/content/about";
import { galleryTiles } from "@/content/gallery";
import { homeImages } from "@/content/images";
import { amorAPrimeraCall, plays, reel, type Play, type Video } from "@/content/projects";
import { site } from "@/content/site";
import styles from "./page.module.css";

/** The whole site: one page, top to bottom. */
export default function Home() {
  return (
    <>
      <Hero />
      <main>
        {/* Backgrounds alternate white / cream, starting with white. */}
        <VideoSection video={reel} number="01" label="Reel" />
        <AboutSection />
        <VideoSection video={amorAPrimeraCall} number="03" label="Proyecto" showTitle />

        <section id="photos" className={`${styles.section} ${styles.alt}`} aria-labelledby="photos-title">
          <div className={styles.container}>
            {/* No visible title here; screen readers still get one. */}
            <h2 id="photos-title" className="visually-hidden">
              Photos
            </h2>
            <div className="reveal">
              <Photos images={galleryTiles} label="Mechi Oliverio, fotografía" layout="grid" initial={8} />
            </div>
          </div>
        </section>

        <section id="teatro" className={styles.section} aria-labelledby="teatro-title">
          <div className={styles.container}>
            <SectionTitle id="teatro-title" number="04" label="Teatro" />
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

/** Small section header: "01 — Reel". */
function SectionTitle({ id, number, label }: { id: string; number: string; label: string }) {
  return (
    <h2 id={id} className={`${styles.heading} reveal`}>
      <span>{number}</span> <span>{label}</span>
    </h2>
  );
}

function AboutSection() {
  return (
    <section id="about" className={`${styles.section} ${styles.alt}`} aria-labelledby="about-title">
      <div className={styles.container}>
        <SectionTitle id="about-title" number="02" label="About" />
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

function VideoSection({
  video,
  number,
  label,
  showTitle = false,
}: {
  video: Video;
  number: string;
  label: string;
  /** Show the video's name under the header (for projects). */
  showTitle?: boolean;
}) {
  const titleId = `${video.id}-title`;
  return (
    <section id={video.id} className={styles.section} aria-labelledby={titleId}>
      <div className={styles.container}>
        <SectionTitle id={titleId} number={number} label={label} />
        {showTitle && <h3 className={`${styles.projectTitle} reveal`}>{video.title}</h3>}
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
      <h2 id="contact-title" className="visually-hidden">
        Contact
      </h2>
      <ul className={styles.contactLinks}>
        <li>
          <a href={`mailto:${site.email}`}>
            <MailIcon />
            <span>{site.email}</span>
          </a>
        </li>
        <li>
          <a href={site.instagram.url} target="_blank" rel="noopener">
            <InstagramIcon />
            <span>
              <span className="visually-hidden">Instagram </span>
              {site.instagram.handle}
            </span>
          </a>
        </li>
      </ul>
      <p className={styles.rights}>© {site.name}. All Rights Reserved.</p>
    </footer>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  width: 22,
  height: 22,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
