export interface Chapter {
  title: string;
  text: string[];
  /** A screenshot at 1.4:1, set into a stone. */
  image?: { src: string; alt: string };
  /** A command or a line of the project's code, shown on its own line. */
  code?: string;
  /** Developer commentary: how it was built, told by the person who built it. */
  commentary?: true;
  /** What the project is made of, at most four parts: each one, then what it does and why it is there. */
  stack?: { name: string; why: string }[];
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
    updated: "2027-01-01",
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
        title: "What it’s made of",
        text: ["Nearly everything here runs in your tab, with a small Rust backend behind it."],
        stack: [
          {
            name: "SolidStart",
            why: "Pages are rendered on the server, so each tool has its own address that search engines can read.",
          },
          {
            name: "DuckDB Wasm",
            why: "A full analytical database inside the tab. It is what lets you run SQL on a file without uploading it.",
          },
          {
            name: "Rust + PostgreSQL",
            why: "The API and the bulk QR worker are written in Rust, with PostgreSQL behind them.",
          },
        ],
      },
      {
        commentary: true,
        title: "Two encoders, on purpose",
        text: [
          "The site ships two QR encoders, and that is deliberate. The generator uses a styling library that draws the dots, colors and logo, and it loads only when you open the tool.",
          "For the homepage it was too heavy, and it gave me no control over single squares. So the live code there uses a tiny encoder that hands back the raw grid, and I draw and animate every square myself.",
          "I once counted the white border in pixels. The standard counts it in squares and asks for four, and my codes had about one. The print check that came out of that fix never says a code will scan. Its best answer is “no problems found”, because it can’t see the ink or the scanner.",
        ],
      },
      {
        commentary: true,
        title: "A query you can stop",
        text: [
          "The hard part was the Cancel button. DuckDB’s usual query call blocks until it is done and can’t be interrupted, so every statement here goes through the streaming call, the only one that can be cancelled.",
          "Memory was the other problem. WebAssembly memory grows and never shrinks, so after a large file the only way to give it back is to end the worker. Leaving the page does exactly that.",
          "One footnote: the engine itself is downloaded from a public CDN the first time you use it. Your file is not sent anywhere.",
        ],
        code: "await handle.conn.cancelSent();",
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
    updated: "2027-01-01",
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
        title: "What it’s made of",
        text: ["tally is a web app, a hosted database and one small service of my own."],
        stack: [
          {
            name: "Vue + Ionic",
            why: "Vue is the framework I’m fastest in. Ionic adds tabs, sheets and gestures that feel like an app, from one web codebase that also installs to the home screen.",
          },
          {
            name: "Supabase",
            why: "Postgres, sign-in and guest accounts without writing a backend. Who may read or change a list is decided by rules inside the database, and those rules have their own tests.",
          },
          {
            name: "IndexedDB",
            why: "The phone’s own copy of every list, and the queue of changes still waiting to be sent.",
          },
          {
            name: "Rust + actix-web",
            why: "The service in between. It is small and cheap to run, it holds a stream open for every phone, and I wanted to build it in Rust. It also keeps the login token in a cookie no script can read.",
          },
        ],
      },
      {
        commentary: true,
        title: "Save first, send later",
        text: [
          "Every change takes the same path, with or without signal. It is written to the phone’s own database, shown on screen and put in a queue. Sending happens afterwards, on its own.",
          "I got this wrong once. Saving waited for the send, so with no signal the checkout sat on “Saving” for about seven seconds. Now a save is finished the moment it is queued.",
          "On slow 4G a list used to appear after 600 ms. Now it takes about 31 ms, the same as with no connection at all.",
        ],
      },
      {
        commentary: true,
        title: "Whose clock is it?",
        text: [
          "“The newest change wins” is one line of code, and most of the work is around it. An edit sends only the fields you changed, so my new quantity doesn’t undo your new note. A delete always wins, and an old copy can never bring an item back.",
          "The worst bug came from clocks. Every device stamps changes with its own time, and the app used the phone’s clock to remember how far it had synced. A list made on another phone showed “5 left” and opened empty, every time. That marker now comes from the server’s own rows.",
        ],
        code: "return new Date(local.updatedAt) > new Date(remote.updatedAt) ? local : remote",
      },
      {
        commentary: true,
        title: "One stream per list",
        text: [
          "Live updates pass through the small Rust service. It keeps one connection to the database’s change feed for each list and fans it out to everyone on that list.",
          "A browser can’t attach a login token to that kind of stream. So the app swaps its token for a ticket that works once and expires in seconds, and the real token never lands in an address or a log.",
          "It once leaked connections until the server stopped answering, every few hours. Two reconnects could race and each open its own feed. Now only one task per list can hold that job.",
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
    updated: "2027-01-01",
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
          "Gaia sits between them: a single program on your own server, with every secret encrypted in one database file.",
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
      {
        title: "What it’s made of",
        text: ["Gaia is four choices, and I can give a reason for each."],
        stack: [
          {
            name: "Go",
            why: "The daemon, the command line and the terminal UI ship as one static file for Linux, macOS and Windows. Go’s standard library covers TLS 1.3, certificates and AES-GCM. And I wanted to build something real in Go.",
          },
          {
            name: "gRPC + mutual TLS",
            why: "An app proves who it is with its certificate, so there is no API token to keep, which would only be one more secret. One .proto file describes the API for the Go, TypeScript and Rust clients. I also wanted to learn it properly.",
          },
          {
            name: "BoltDB",
            why: "A database that lives inside the program: one file, no server to run, and real transactions.",
          },
          {
            name: "Bubble Tea",
            why: "The terminal UI, down to the turning globe on the start screen.",
          },
        ],
      },
      {
        commentary: true,
        title: "One passphrase, one key",
        text: [
          "There is one key, and it comes straight from the passphrase. scrypt stretches the passphrase into 256 bits, and that key seals every value with AES-256-GCM under its own random nonce. Locking wipes the key from memory.",
          "There is no second layer of keys. The price is that a new passphrase means re-encrypting every secret, so Gaia takes a backup first and then does it all in one transaction.",
          "Only the values are encrypted. Names and namespaces can be read by anyone who copies the file, and the docs say that too.",
        ],
        code: "ciphertext := gcm.Seal(nonce, nonce, plaintext, nil)",
      },
      {
        commentary: true,
        title: "A certificate is not a permission",
        text: [
          "My worst bug here was a design mistake, not a typo. Every certificate is signed by Gaia’s own authority, and for a while that signature was all the admin API asked for. Any registered app could have called it.",
          "A security review caught it. Admin certificates now carry a marker that only local tooling holding the authority’s key can stamp, and certificates issued over the network never get one.",
          "Revoking works on the same idea. A revoked certificate still passes the TLS handshake, so every call looks the app up before any handler runs.",
        ],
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
    updated: "2027-01-01",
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
          "Pins are reported by the firmware itself. The sketch prints one line per sample and the page reads it out of the serial log.",
          "Talking to a board needs Chrome or Edge, because Firefox and Safari don’t support Web Serial.",
        ],
        code: "@gpio o=<hex> e=<hex> i=<hex>",
      },
      {
        title: "What it’s made of",
        text: ["Two halves: a Rust server that builds, and a page that talks to the board."],
        stack: [
          {
            name: "Rust + Axum",
            why: "The API. Its types are shared with the page: the TypeScript ones are generated from the Rust ones, and a test fails when they drift.",
          },
          {
            name: "PostgreSQL",
            why: "Sketches, the build cache and the build queue. The queue is a table, and a worker claims a job with FOR UPDATE SKIP LOCKED.",
          },
          {
            name: "Server-sent events",
            why: "Build logs stream to the page as they happen. Lose the connection and the page picks up where it stopped.",
          },
          {
            name: "esptool-js",
            why: "Speaks the chip’s bootloader protocol over Web Serial. I carry a local patch for it, and the serial fix described further on lives there.",
          },
        ],
      },
      {
        commentary: true,
        title: "Compiling a stranger’s code",
        text: [
          "A build farm runs code written by strangers, so every project is treated as hostile. Each build has two phases. The first downloads dependencies with network access, and a project can’t bring its own Cargo config to it.",
          "The second compiles with no network at all, inside gVisor, on a read-only system. The build folder lives in memory and is gone when the job ends, so one build can’t leave anything behind for the next.",
          "A build’s identity is a hash of its sources, the board, the toolchain and the build image. Same hash, same firmware. The ready-made examples are cache entries filled in ahead of time.",
        ],
      },
      {
        commentary: true,
        title: "The byte that arrived twice",
        text: [
          "The strangest bug was a byte that arrived twice. Reading flash back stalled in Chrome on macOS. One cause I could pin down: Chrome opens the port in a mode where macOS stores every 0xFF byte twice, in a queue of 1,024 bytes.",
          "Erased flash is nothing but 0xFF, so a 512-byte packet could need 1,026. The page now asks for 448-byte packets. I tried it on two ESP32-S3 boards. Windows is untested.",
          "Writing is simpler on purpose. The farm merges bootloader, partition table and app into one image, so the browser does a single write at offset 0.",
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
