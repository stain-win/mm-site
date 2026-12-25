const SOCIALS = [
  { label: "GitHub", href: "https://github.com/stain-win" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/miroslav-mitrovi%C4%87-573a0529/" },
  { label: "Request CV", href: "mailto:hello@miroslavmitrovic.rs?subject=CV%20request" }
];

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" class="relative pt-24 sm:pt-36">
      <div class="mx-auto max-w-[1600px] px-5 sm:px-8">
        <h2
          id="contact-heading"
          data-reveal="up"
          class="mb-14 font-mono text-xs uppercase tracking-[0.22em] text-signal sm:mb-20"
        >
          (03) — Contact
        </h2>

        <p
          data-reveal="up"
          class="font-display font-semibold uppercase leading-[0.95] tracking-tightest text-bone"
        >
          <span class="block text-[clamp(2.6rem,9vw,8.5rem)]">Let's build</span>
          <span class="block text-[clamp(2.6rem,9vw,8.5rem)]">
            something{" "}
            <em class="font-serif font-normal lowercase italic text-signal">rare.</em>
          </span>
        </p>

        <div class="mt-14 flex flex-col gap-10 sm:mt-20 sm:flex-row sm:items-end sm:justify-between">
          <a
            data-reveal="up"
            href="mailto:hello@miroslavmitrovic.rs"
            class="group font-display text-xl font-medium tracking-tight text-bone underline decoration-line decoration-1 underline-offset-8 transition-colors hover:decoration-signal sm:text-3xl"
          >
            hello@miroslavmitrovic.rs
          </a>
          <ul data-reveal="up" class="flex flex-wrap gap-x-7 font-mono text-xs uppercase tracking-[0.18em]">
            {SOCIALS.map((social) => (
              <li>
                <a
                  href={social.href}
                  rel="me noopener"
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  class="text-ash transition-colors hover:text-signal"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div class="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line py-7 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
          <p>© 2026 Miroslav Mitrović</p>
          <p class="hidden sm:block">44.7866° N, 20.4489° E — Belgrade</p>
          <p>Set in Bricolage Grotesque &amp; Gambetta</p>
        </div>
      </div>
    </footer>
  );
}
