import { impactStats } from "../app/data/impact";
import { SectionHeading } from "./SectionHeading";
import styles from "./Impact.module.css";

export function Impact() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className={`wrap ${styles.section}`}
    >
      <SectionHeading
        id="impact-heading"
        eyebrow="Selected impact"
        title="Numbers I can point to"
        intro="Each of these ties back to a specific system I built — details in Experience and Projects below."
      />

      <ul className={styles.grid}>
        {impactStats.map((stat) => (
          <li key={stat.label} className={styles.card}>
            <p className={styles.value}>{stat.value}</p>
            <p className={styles.label}>{stat.label}</p>
            <p className={styles.source}>{stat.source}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
