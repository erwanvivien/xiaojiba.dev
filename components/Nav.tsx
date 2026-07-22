import styles from "./Nav.module.css";

const links = [
  { href: "#impact", label: "Impact" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#experiments", label: "Experiments" },
  { href: "#open-source", label: "Open source" },
  { href: "#about", label: "About" },
];

export function Nav() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#top" className={styles.logo}>
          Erwan Vivien
        </a>

        <details className={styles.toggle}>
          <summary className={styles.summary} aria-label="Toggle navigation menu">
            <span aria-hidden="true">Menu</span>
          </summary>

          <nav aria-label="Primary" className={styles.nav}>
            <ul className={styles.list}>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
            <a href="#contact" className={styles.cta}>
              Contact
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
