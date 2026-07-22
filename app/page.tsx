import type { Metadata } from "next";

import { Nav } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Impact } from "../components/Impact";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Experiments } from "../components/Experiments";
import { OpenSource } from "../components/OpenSource";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Impact />
        <Experience />
        <Projects />
        <Experiments />
        <OpenSource />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
