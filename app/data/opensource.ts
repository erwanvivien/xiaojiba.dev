export type OpenSourceContribution = {
  project: string;
  projectUrl: string;
  area: string;
  description: string;
  count: number;
  representativeUrl: string;
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: "MP4Box.js",
    projectUrl: "https://github.com/gpac/mp4box.js",
    area: "MP4 parsing",
    description:
      "Fixed box-parsing bugs in this in-browser MP4 demuxer/parser — incorrect pssh, edts, and VisualSampleEntry handling — plus tooling (ESLint, Husky).",
    count: 6,
    representativeUrl: "https://github.com/gpac/mp4box.js/pull/472",
  },
  {
    project: "mp4-muxer",
    projectUrl: "https://github.com/Vanilagy/mp4-muxer",
    area: "MP4 muxing",
    description:
      "Contributed library improvements to this WebCodecs-based MP4 muxer.",
    count: 1,
    representativeUrl: "https://github.com/Vanilagy/mp4-muxer/pull/66",
  },
  {
    project: "wasm_thread",
    projectUrl: "https://github.com/chemicstry/wasm_thread",
    area: "WebAssembly threading",
    description:
      "Added an API for supplying a custom worker shim, plus broader improvements to this Rust-to-WASM threading crate.",
    count: 2,
    representativeUrl: "https://github.com/chemicstry/wasm_thread/pull/15",
  },
  {
    project: "wasm-bindgen",
    projectUrl: "https://github.com/wasm-bindgen/wasm-bindgen",
    area: "WebAssembly tooling",
    description:
      "Fixed repeated-initialization handling in the generated JS glue code.",
    count: 1,
    representativeUrl: "https://github.com/wasm-bindgen/wasm-bindgen/pull/3320",
  },
  {
    project: "libimagequant",
    projectUrl: "https://github.com/ImageOptim/libimagequant",
    area: "Image processing",
    description:
      "Fixed a crash on 32-bit architectures in the image-quantization library behind pngquant.",
    count: 1,
    representativeUrl: "https://github.com/ImageOptim/libimagequant/pull/104",
  },
  {
    project: "SvelteUI",
    projectUrl: "https://github.com/svelteuidev/svelteui",
    area: "UI components",
    description: "Fixed a missing style prop on a form component.",
    count: 1,
    representativeUrl: "https://github.com/svelteuidev/svelteui/pull/496",
  },
  {
    project: "MDN Web Docs",
    projectUrl: "https://github.com/mdn/content",
    area: "Web-platform docs",
    description: "Refactored a pointer-events example in the web platform documentation.",
    count: 1,
    representativeUrl: "https://github.com/mdn/content/pull/34909",
  },
];
