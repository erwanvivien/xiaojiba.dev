export type ImpactStat = {
  value: string;
  label: string;
  source: string;
};

export const impactStats: ImpactStat[] = [
  {
    value: "100×",
    label: "faster exports at peak",
    source: "Jitter — rendering pipeline with caching & smart pipelining",
  },
  {
    value: "20×",
    label: "faster GIF export",
    source: "Jitter — first WebAssembly integration",
  },
  {
    value: "10×",
    label: "faster MP4-heavy exports",
    source: "Jitter — WASM video-frame extraction",
  },
  {
    value: "300K+",
    label: "crate downloads",
    source: "FastQR — QR codes in Rust & WebAssembly",
  },
  {
    value: "~€1M",
    label: "gross revenue supported",
    source: "Maison Bundle — e-commerce platform, built & operated solo",
  },
];
