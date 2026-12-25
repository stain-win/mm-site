export interface Project {
  index: string;
  title: string;
  blurb: string;
  category: string;
  preview: string;
  animation?: string;
  /** A tight 1.4:1 crop of the preview's strongest part. */
  detail: string;
  /** The whole first screen at 1.4:1, with a margin for the stone's rim. */
  wide: string;
  href: string;
  action: string;
  art: "wave" | "fold" | "orbit";
}

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "CodeGenerato.rs",
    blurb:
      "Validate JSON, generate QR codes or convert timestamps. Each tool runs in your browser, so your data stays on your device.",
    category: "Developer tools",
    preview: "/work/codegenerato.png",
    detail: "/work/codegenerato-detail.jpg",
    wide: "/work/codegenerato-wide.jpg",
    href: "https://codegenerato.rs/",
    action: "Explore tools",
    art: "wave",
  },
  {
    index: "02",
    title: "tally",
    blurb:
      "A shared shopping list that updates as you shop. Everyone in the household can check off groceries, pull up loyalty cards and track spending.",
    category: "Household app",
    preview: "/work/tally.png",
    detail: "/work/tally-detail.jpg",
    wide: "/work/tally-wide.jpg",
    href: "https://tally.rs/",
    action: "Visit tally",
    art: "fold",
  },
  {
    index: "03",
    title: "Gaia",
    blurb:
      "A secrets manager for applications. Store credentials in an encrypted database and load them into a process without keeping a local .env file.",
    category: "Developer infrastructure",
    preview: "/work/gaia.png",
    detail: "/work/gaia-detail.jpg",
    wide: "/work/gaia-wide.jpg",
    animation: "/work/gaia.gif",
    href: "https://github.com/stain-win/gaia",
    action: "View on GitHub",
    art: "orbit",
  },
];
