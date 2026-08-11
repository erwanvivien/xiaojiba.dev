import { projects } from "../app/data/projects";
import { SectionHeading } from "./SectionHeading";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`wrap ${styles.section}`}
    >
      <SectionHeading
        id="projects-heading"
        eyebrow="Selected projects"
        title="Things I've built end to end"
      />

      <div className={styles.list}>
        {projects.map((project) => (
          <article
            key={project.slug}
            id={`project-${project.slug}`}
            className={styles.card}
          >
            <div className={styles.main}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.tagline}>{project.tagline}</p>

              {project.description.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}

              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <ul className={styles.linkList}>
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} rel="noopener noreferrer">
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ul className={styles.stats}>
              {project.stats.map((stat) => (
                <li key={stat.label}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
