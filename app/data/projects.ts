export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string[];
  stats: { value: string; label: string }[];
  tags: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "maison-bundle",
    title: "Maison Bundle",
    tagline:
      "Solo-built e-commerce platform for a French digital-products business",
    description: [
      "I was the sole engineer behind this full-stack e-commerce platform — product, development, infrastructure, operations, internal tools, and every technical decision in between. The platform has supported around €1M in gross revenue.",
      "The core engineering problem was traffic shape, not traffic volume: sales run as short campaigns, so customers arrive in one enormous wave over roughly a week rather than a steady trickle. I designed the platform and infrastructure to stay reliable through that concentrated load, alongside building the customer-facing site, dashboards, monitoring, an admin CMS, internal tools, and the backend underneath all of it.",
    ],
    stats: [
      { value: "~€1M", label: "gross revenue supported" },
      { value: "1 wk", label: "typical campaign window driving peak load" },
      { value: "1", label: "engineer — product to infrastructure" },
    ],
    tags: [
      "Full-stack",
      "Infrastructure",
      "High-concurrency",
      "Product ownership",
    ],
    links: [
      { label: "Visit maison-bundle.com", href: "https://maison-bundle.com" },
    ],
  },
  {
    slug: "fastqr",
    title: "FastQR",
    tagline: "A QR code encoder, written from scratch against the spec",
    description: [
      "FastQR implements QR code generation from the ground up in Rust, straight from the ISO 18004 specification — no wrapping an existing library. It's built for raw CPU performance and for compiling cleanly to WebAssembly.",
      "It's a finished piece of work, not something I actively maintain: a self-contained exercise in reading a dense spec correctly and making the result fast.",
    ],
    stats: [
      { value: "300K+", label: "crate downloads" },
      { value: "290", label: "GitHub stars" },
      { value: "6–8×", label: "faster than the compared Rust QR crate" },
    ],
    tags: ["Rust", "WebAssembly", "Benchmarking", "Spec implementation"],
    links: [
      {
        label: "View source on GitHub",
        href: "https://github.com/erwanvivien/fast_qr",
      },
      { label: "View on crates.io", href: "https://crates.io/crates/fast_qr" },
    ],
  },
  {
    slug: "invradar",
    title: "Invradar",
    tagline: "Mobile companion app for the Flash Invaders game",
    description: [
      "Recently interested in the Flash Invaders game, I've began to tinker with a companion app that sends you a notification when you're close to one.",
      "The small notification app quickly became a fully fledged application allowing user to access a map, the whole catalog of invaders and share informations using a chat.",
    ],
    stats: [
      { value: "~100", label: "daily active users" },
      { value: "1st Aug", label: "the first release on the GPlay store" },
      { value: "3 weeks", label: "the time it took to create the app" },
    ],
    tags: ["Mobile", "Product", "Design"],
    links: [
      { label: "Visit invradar.app", href: "https://invradar.app" },
      { label: "Check the iOS version", href: "#project-invradar" },
      {
        label: "Check the Android version",
        href: "https://play.google.com/store/apps/details?id=app.invradar",
      },
    ],
  },
];
