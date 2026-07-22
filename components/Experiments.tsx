import { experiments } from "../app/data/experiments";
import { SectionHeading } from "./SectionHeading";
import styles from "./Experiments.module.css";

export function Experiments() {
  return (
    <section
      id="experiments"
      aria-labelledby="experiments-heading"
      className={`wrap ${styles.section}`}
    >
      <SectionHeading
        id="experiments-heading"
        eyebrow="Experiments"
        title="Honest experiments, not polished startups"
        intro="Side projects I build to poke at a technology or an idea I'm curious about. Some stuck around, some didn't — that's the point."
      />

      <ul className={styles.grid}>
        {experiments.map((experiment) => (
          <li key={experiment.title} className={styles.card}>
            <div className={styles.head}>
              <h3 className={styles.title}>{experiment.title}</h3>
              <span className={styles.status} data-status={experiment.status}>
                {experiment.status}
              </span>
            </div>
            <p className={styles.idea}>{experiment.idea}</p>
            <p className={styles.description}>{experiment.description}</p>
            <a href={experiment.href} rel="noopener noreferrer" className={styles.link}>
              Visit {experiment.title} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
