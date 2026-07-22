import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Nothing rendered at this route.</h1>
      <p className={styles.description}>
        This is a one-page site — everything lives at the root.
      </p>
      <a href="/" className={styles.link}>
        Back to xiaojiba.dev
      </a>
    </main>
  );
}
