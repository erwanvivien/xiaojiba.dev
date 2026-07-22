import { SectionHeading } from "./SectionHeading";
import styles from "./About.module.css";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={`wrap ${styles.section}`}
    >
      <SectionHeading id="about-heading" eyebrow="About" title="A bit more about me" />

      <div className={styles.body}>
        <p>
          I like taking things apart to see why they&apos;re slow. Profiling a
          render loop, reading a spec that everyone else wraps a library
          around, figuring out why a browser does what it does — that&apos;s
          the part of the job I&apos;d do for free.
        </p>
        <p>
          Rust and WebAssembly appeal to me for the same reason: they let me
          work a level below the usual web abstractions without leaving the
          web. But I&apos;m not only interested in the low-level stuff — I
          still like shipping complete products, from the database schema to
          the pixel on screen, and I build experiments constantly just to
          understand a new technology before I trust it.
        </p>
        <p>
          I also like explaining what I learn. Two years mentoring engineering
          students taught me that if I can&apos;t explain a system simply, I
          probably don&apos;t understand it well enough yet.
        </p>
        <p>
          I do my best work on ambitious, collaborative teams that take the
          product seriously without taking themselves too seriously.
        </p>
      </div>
    </section>
  );
}
