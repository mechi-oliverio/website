import Image from "next/image";
import type { Project } from "@/content/projects";
import { PageHeader } from "./PageHeader";
import { RichText } from "./RichText";
import { Slideshow } from "./Slideshow";
import { YouTube } from "./YouTube";
import styles from "./ProjectView.module.css";

/** Page body for a project: video + credits, or text + photos + ficha técnica. */
export function ProjectView({ project }: { project: Project }) {
  const { title, synopsis, instagram, youtubeId, credits, creditGroups, gallery, poster } = project;

  const portrait = gallery
    ? gallery.filter((img) => img.height > img.width).length > gallery.length / 2
    : false;

  const carousel = gallery && (
    <Slideshow
      images={gallery}
      label={`${title}, foto`}
      fit="contain"
      controls
      sizes="(max-width: 1024px) 100vw, 600px"
      className={styles.carousel}
      style={{ aspectRatio: portrait ? "2 / 3" : "3 / 2" }}
    />
  );

  const text = (
    <>
      {synopsis?.map((paragraph) => (
        <p key={paragraph}>
          <RichText text={paragraph} />
        </p>
      ))}
      {instagram && (
        <p className={styles.instagram}>
          <a href={instagram.url} target="_blank" rel="noopener">
            {instagram.handle}
          </a>
        </p>
      )}
    </>
  );

  const ficha = creditGroups && (
    <section className={styles.ficha} aria-label="Ficha técnica">
      {poster && <h2 className={styles.fichaTitle}>Ficha técnica</h2>}
      {creditGroups.map((group) => (
        <div key={group.title} className={styles.group}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );

  return (
    <>
      <PageHeader title={title} />

      {youtubeId && (
        <div className={styles.video}>
          <YouTube id={youtubeId} title={title} />
        </div>
      )}

      {credits && (
        <dl className={styles.credits}>
          {credits.map((credit) => (
            <div key={credit.role}>
              <dt>{credit.role}</dt>
              <dd>
                <RichText text={credit.names} />
              </dd>
            </div>
          ))}
        </dl>
      )}

      {(synopsis || gallery) && (
        <div className={styles.columns}>
          {poster ? (
            <>
              <div className={styles.main}>
                {text}
                {carousel}
              </div>
              <aside className={styles.side}>
                <Image
                  src={poster.src}
                  alt={`Cartel de ${title}`}
                  width={poster.width}
                  height={poster.height}
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className={styles.poster}
                />
                {ficha}
              </aside>
            </>
          ) : (
            <>
              <div className={styles.main}>
                {text}
                {ficha}
              </div>
              <aside className={styles.side}>{carousel}</aside>
            </>
          )}
        </div>
      )}
    </>
  );
}
