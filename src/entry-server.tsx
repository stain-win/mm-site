// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en" class="scroll-smooth">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="theme-color" content="#0e2327" />
          <link rel="icon" href="/favicon.ico" sizes="32x32" />
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />
          <link rel="preconnect" href="https://api.fontshare.com" crossorigin="" />
          <link rel="preconnect" href="https://cdn.fontshare.com" crossorigin="" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
          {/* Switzer (body) + Gambetta (editorial italic) from Fontshare */}
          <link
            rel="stylesheet"
            href="https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap"
          />
          <link
            rel="stylesheet"
            href="https://api.fontshare.com/v2/css?f[]=gambetta@400,401&display=swap"
          />
          {/* Bricolage Grotesque (display) — VARIABLE build (wght 200–800) drives the kinetic hero */}
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap"
          />
          {/* Flags JS availability before first paint so GSAP initial states never hide content from crawlers or no-JS users */}
          <script innerHTML={`document.documentElement.classList.add("js")`} />
          {assets}
        </head>
        <body class="bg-ink text-bone antialiased">
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
