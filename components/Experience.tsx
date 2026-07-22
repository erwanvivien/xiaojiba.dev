import { jobs } from "../app/data/experience";
import { SectionHeading } from "./SectionHeading";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={`wrap ${styles.section}`}
    >
      <SectionHeading
        id="experience-heading"
        eyebrow="Professional experience"
        title="Where the work happened"
      />

      <ol className={styles.list}>
        {jobs.map((job) => (
          <li key={job.org} className={styles.item}>
            <article>
              <header className={styles.itemHeader}>
                <div>
                  <h3 className={styles.role}>{job.role}</h3>
                  <p className={styles.org}>
                    {job.orgUrl ? (
                      <a href={job.orgUrl} rel="noopener noreferrer">
                        {job.org}
                      </a>
                    ) : (
                      job.org
                    )}
                  </p>
                </div>
                <p className={styles.dates}>
                  {job.start} – {job.end}
                </p>
              </header>

              <p className={styles.summary}>{job.summary}</p>

              {job.highlights.length > 0 && (
                <ul className={styles.highlights}>
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
