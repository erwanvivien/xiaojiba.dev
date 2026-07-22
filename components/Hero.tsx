import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Hi, I&apos;m Erwan.</p>
          <h1 className={styles.title}>I build fast, useful web products.</h1>
          <p className={styles.description}>
            I&apos;m a product-minded full-stack engineer working across frontend
            architecture, browser rendering, media pipelines, backend systems,
            Rust, and WebAssembly.
          </p>

          <p className={styles.availability}>
            <span className={styles.dot} aria-hidden="true" />
            Currently looking for my next full-time engineering role — based
            in Paris, open to remote.
          </p>

          <div className={styles.actions}>
            <a href="#impact" className={styles.primary}>
              Explore my work
            </a>
            <a href="#contact" className={styles.secondary}>
              Get in touch
            </a>
          </div>

          <ul className={styles.links}>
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
              <a href="mailto:vivien.erwan@gmail.com">Email</a>
            </li>
            <li>
              <a href="/CV-SE.pdf">CV</a>
            </li>
          </ul>
        </div>

        <svg
          className={styles.graphic}
          viewBox="0 0 220 160"
          role="img"
          aria-label="Stylized pipeline diagram of stacked processing stages"
        >
          <g fill="none" strokeWidth="2" strokeLinecap="round" className={styles.rails}>
            <path d="M10 40 H210" />
            <path d="M10 80 H210" />
            <path d="M10 120 H210" />
          </g>
          <g strokeWidth="2" strokeLinecap="round" className={styles.links2}>
            <path d="M28 40 V80" />
            <path d="M90 80 V120" />
            <path d="M160 40 V120" />
          </g>
          <g className={styles.nodesPrimary}>
            <circle cx="28" cy="40" r="5" />
            <circle cx="90" cy="80" r="5" />
            <circle cx="160" cy="40" r="5" />
          </g>
          <g className={styles.nodesFaint}>
            <circle cx="28" cy="80" r="4" />
            <circle cx="90" cy="120" r="4" />
            <circle cx="160" cy="120" r="4" />
          </g>
        </svg>
      </div>
    </section>
  );
}
