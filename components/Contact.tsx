import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`wrap ${styles.section}`}
    >
      <div className={styles.panel}>
        <h2 id="contact-heading" className={styles.title}>
          Let&apos;s build something worth shipping.
        </h2>
        <p className={styles.description}>
          I&apos;m looking for my next full-time engineering role. If
          you&apos;re building an ambitious product and care about
          performance, product quality, and real engineering ownership,
          let&apos;s talk.
        </p>

        <ul className={styles.links}>
          <li>
            <a href="mailto:vivien.erwan@gmail.com" className={styles.primary}>
              vivien.erwan@gmail.com
            </a>
          </li>
          <li>
            <a href="https://github.com/erwanvivien" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/erwan-vivien/"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href="/CV-SE.pdf">Download CV</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
