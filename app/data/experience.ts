export type Job = {
  role: string;
  org: string;
  orgUrl?: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
};

export const jobs: Job[] = [
  {
    role: "Software Graphics Engineer",
    org: "Jitter",
    orgUrl: "https://jitter.video",
    start: "Feb 2023",
    end: "Mar 2026",
    summary:
      "Jitter is a browser-based motion design product. I owned performance-critical systems end to end — rendering and export, web APIs, backend services, and what happens after ship — on a product team of about 15.",
    highlights: [
      "Architected a rendering pipeline built on caching and smart pipelining, cutting some export times by up to 100×.",
      "Led Jitter's first WebAssembly integration, making GIF export around 20× faster, then extended WASM to path simplification and easing calculations.",
      "Built a video-frame extraction system that made MP4-heavy exports roughly 10× faster.",
      "Reworked the MP4, WebM, and GIF exporters for reliability, maintainability, and scale.",
      "Shipped full-stack features end to end — SSO, API design, pricing-backend refactors, and production backend work.",
    ],
  },
  {
    role: "Teaching Assistant",
    org: "EPITA",
    orgUrl: "https://www.epita.fr",
    start: "2021",
    end: "2023",
    summary:
      "Taught and mentored fourth-year engineering students in C, C++, Java, and JavaScript — reviewing code, debugging gnarly systems bugs, and helping build courses and projects used by 800+ students.",
    highlights: [],
  },
];
