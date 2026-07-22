import styles from "./SectionHeading.module.css";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ id, eyebrow, title, intro }: Props) {
  return (
    <div className={styles.heading}>
      <p className={styles.eyebrow} aria-hidden="true">
        {eyebrow}
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
    </div>
  );
}
