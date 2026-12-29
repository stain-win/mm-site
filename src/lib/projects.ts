export interface Chapter {
  title: string;
  text: string[];
  /** A screenshot at 1.4:1, set into a stone. */
  image?: { src: string; alt: string };
  /** A command shown on its own line. */
  code?: string;
}

/** Splits copy into its first sentence, which is set in the serif, and the rest. */
export const splitLede = (text: string): [lede: string, rest: string] => {
  const lede = text.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? text;
  return [lede, text.slice(lede.length).trim()];
};

export interface Project {
  /** The page lives at /work/<slug>. */
  slug: "codegenerato" | "tally" | "gaia" | "esp32rs";
  /** What it is in a few words, for the page title. */
  summary: string;
  /** When the page's content last changed, for the sitemap. */
  updated: string;
  /** The schema.org type and its own fields. */
  schema: { "@type": string } & Record<string, string>;
  intro: string;
  chapters: Chapter[];
  builtWith: string[];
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
    slug: "codegenerato",
    summary: "Free online developer tools",
    updated: "2026-12-25",
    schema: {
      "@type": "WebApplication",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
    },
    intro:
      "More than twenty small tools for the jobs that interrupt a developer’s day.",
    chapters: [
      {
        title: "Everything in the tab",
        text: [
          "Check some JSON, read a token, turn a timestamp into a date, make a QR code. Each tool opens straight away and does one job.",
          "Nearly all of them run in your browser, so what you paste in stays on your device.",
        ],
        image: {
          src: "/work/codegenerato-wide.jpg",
          alt: "The CodeGenerato.rs homepage, with a QR code generator and a list of featured tools",
        },
      },
      {
        title: "A QR code for anything",
        text: [
          "Links, WiFi logins, contact cards and more. The code redraws as you type. Change the colors, reshape the dots or put your logo in the middle.",
          "Save it as a PNG, or as an SVG for print. For a big batch, the bulk generator takes a CSV file and does that work on a server.",
        ],
        image: {
          src: "/work/codegenerato-qr.jpg",
          alt: "The QR Code Generator in CodeGenerato.rs, with a live preview of a code for a website",
        },
      },
      {
        title: "SQL for a JSON file",
        text: [
          "The JSON SQL Analyzer is the most ambitious tool here. Drop in a large log and question it with SQL.",
          "There’s no server involved. The page loads DuckDB, a full analytical database, as WebAssembly. A slow query can be cancelled halfway through.",
        ],
        image: {
          src: "/work/codegenerato-sql.jpg",
          alt: "The JSON SQL Analyzer in CodeGenerato.rs",
        },
      },
      {
        title: "Built with",
        text: [
          "SolidStart renders the pages, so each tool has its own address that search engines can read.",
        ],
      },
    ],
    builtWith: ["SolidStart", "TypeScript", "Tailwind CSS", "DuckDB Wasm"],
    index: "01",
    title: "CodeGenerato.rs",
    blurb:
      "Validate JSON, generate QR codes or convert timestamps. Nearly every tool runs in your browser, so your data stays on your device.",
    category: "Developer tools",
    preview: "/work/codegenerato.png",
    detail: "/work/codegenerato-detail.jpg",
    wide: "/work/codegenerato-wide.jpg",
    href: "https://codegenerato.rs/",
    action: "Explore tools",
    art: "wave",
  },
  {
    slug: "tally",
    summary: "Shared shopping list app",
    updated: "2026-12-25",
    schema: {
      "@type": "WebApplication",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
    },
    intro: "One shopping list for the whole household, kept in sync as you shop.",
    chapters: [
      {
        title: "Who’s getting the milk?",
        text: [
          "Share a list with the people you live with. When someone ticks off the milk, it’s ticked off for everyone.",
          "Loyalty cards and a simple budget sit next to the list, because you need all three at the till.",
        ],
        image: {
          src: "/work/tally-wide.jpg",
          alt: "The tally homepage, showing a shared shopping list with two people on it",
        },
      },
      {
        title: "No signal, no problem",
        text: [
          "Phones often lose signal in a shop. So tally saves each change on your phone first and shows it at once.",
          "Changes made offline wait in a queue and send when you’re back online. If two people edit the same item, the newest change wins.",
        ],
        image: {
          src: "/work/tally-features.jpg",
          alt: "tally’s overview of shared lists, loyalty cards and budget",
        },
      },
      {
        title: "Built with",
        text: [
          "The app is written in Vue and Ionic. A small Rust service passes live updates to everyone on a list.",
        ],
      },
    ],
    builtWith: ["Vue", "Ionic", "TypeScript", "Supabase", "Rust"],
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
    slug: "gaia",
    summary: "Self-hosted secrets manager",
    updated: "2026-12-25",
    schema: {
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/stain-win/gaia",
      programmingLanguage: "Go",
      license: "https://opensource.org/license/mit",
    },
    intro:
      "A small, self-hosted home for passwords and API keys. It’s open source.",
    chapters: [
      {
        title: "Between .env and Vault",
        text: [
          "A .env file is easy to commit by accident. HashiCorp Vault is a lot to run for one small web app.",
          "Gaia sits between them: a single program on your own server, with one encrypted database file.",
        ],
        image: {
          src: "/work/gaia-wide.jpg",
          alt: "Gaia’s start screen in a terminal, with a green globe",
        },
      },
      {
        title: "Locked by default",
        text: [
          "Gaia starts locked and stays that way until you enter the passphrase. Only then is the key held in memory.",
          "Every app connects with its own certificate and can read only its own secrets, plus a shared space. Revoke an app and its next request is refused.",
        ],
        image: {
          src: "/work/gaia-records.jpg",
          alt: "Gaia’s terminal interface, listing the secrets that belong to one app",
        },
      },
      {
        title: "Nothing left on disk",
        text: [
          "One command starts your app with the shared secrets already in its environment. For an app’s own secrets there are Go, TypeScript and Rust libraries.",
          "It has limits. Someone with root access to an unlocked server can still get in, and the README says so.",
        ],
        code: "gaia exec -- node server.js",
      },
    ],
    builtWith: ["Go", "gRPC", "Mutual TLS", "BoltDB", "AES-256-GCM"],
    index: "03",
    title: "Gaia",
    blurb:
      "A secrets manager for applications. Store credentials in an encrypted database and load them into a process without keeping a local .env file.",
    category: "Developer infrastructure",
    preview: "/work/gaia.png",
    detail: "/work/gaia-detail.jpg",
    wide: "/work/gaia-wide.jpg",
    href: "https://github.com/stain-win/gaia",
    action: "View on GitHub",
    art: "orbit",
  },
  {
    slug: "esp32rs",
    summary: "Rust on ESP32, in the browser",
    updated: "2026-12-29",
    schema: {
      "@type": "WebApplication",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Flashing a board requires Web Serial (Chrome or Edge)",
    },
    intro:
      "Write Rust for a small ESP32 board and run it on the real thing, straight from a browser tab.",
    chapters: [
      {
        title: "One minute to the first blink",
        text: [
          "Getting an LED to blink with Rust usually starts with a compiler, a flashing tool, some drivers and a long setup guide.",
          "Here you open a page, plug in the board, then press Build and Flash. There is nothing to install and no account to make.",
        ],
        image: {
          src: "/work/esp32rs-wide.jpg",
          alt: "The esp32.rs homepage: Rust on ESP32, instantly in your browser",
        },
      },
      {
        title: "Built far away, flashed right here",
        text: [
          "The editor holds a normal Rust project. A build farm compiles it in an isolated sandbox, and code it has seen before comes back at once.",
          "Your browser then writes the result to the board over USB. It checks the chip first, and refuses to flash the wrong one.",
        ],
        image: {
          src: "/work/esp32rs-play.jpg",
          alt: "The esp32.rs playground, open on a short Rust program that blinks an LED",
        },
      },
      {
        title: "Every sketch is a link",
        text: [
          "Save a sketch and it gets a private address that is hard to guess. Publish it, and anyone can find it and clone it into their own editor.",
          "Some examples are already built, so a new board can do something useful before you write a line.",
        ],
        image: {
          src: "/work/esp32rs-explore.jpg",
          alt: "Two community firmwares on esp32.rs, each with its target board and a button to clone it",
        },
      },
      {
        title: "Look inside a running board",
        text: [
          "The debug page connects to a board that already has firmware on it. It shows the serial log, how the flash is divided up and, if the firmware reports them, the state of each pin.",
          "Talking to a board needs Chrome or Edge, because Firefox and Safari don’t support Web Serial.",
        ],
      },
    ],
    builtWith: ["Rust", "SolidJS", "Web Serial", "PostgreSQL", "gVisor"],
    index: "04",
    title: "esp32.rs",
    blurb:
      "A browser editor for Rust on ESP32 boards. It compiles your code on a build farm and flashes the board on your desk, with nothing to install.",
    category: "Embedded development",
    preview: "/work/esp32rs-wide.jpg",
    detail: "/work/esp32rs-wide.jpg",
    wide: "/work/esp32rs-wide.jpg",
    href: "https://esp32.rs",
    action: "Open esp32.rs",
    art: "wave",
  },
];
