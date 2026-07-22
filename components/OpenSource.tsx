import { openSourceContributions } from "../app/data/opensource";
import { SectionHeading } from "./SectionHeading";
import styles from "./OpenSource.module.css";

export function OpenSource() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className={`wrap ${styles.section}`}
    >
      <SectionHeading
        id="open-source-heading"
        eyebrow="Open source"
        title="Merged fixes in other people's projects"
        intro="Mostly bugs I hit while building something else — MP4 parsing, WebAssembly tooling, image processing. Every item below links to a merged pull request."
      />

      <ul className={styles.list}>
        {openSourceContributions.map((contribution) => (
          <li key={contribution.project} className={styles.item}>
            <div className={styles.meta}>
              <a
                href={contribution.projectUrl}
                rel="noopener noreferrer"
                className={styles.project}
              >
                {contribution.project}
              </a>
              <span className={styles.area}>{contribution.area}</span>
            </div>
            <p className={styles.description}>{contribution.description}</p>
            <a
              href={contribution.representativeUrl}
              rel="noopener noreferrer"
              className={styles.link}
            >
              {contribution.count > 1
                ? `View ${contribution.count} merged PRs ↗`
                : "View merged PR ↗"}
            </a>
          </li>
        ))}
      </ul>

      <p className={styles.more}>
        <a href="https://github.com/erwanvivien" rel="noopener noreferrer">
          See more on GitHub ↗
        </a>
      </p>
    </section>
  );
}
