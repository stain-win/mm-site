import { PROJECTS } from "~/lib/projects";
import { HOME_UPDATED, SITE, projectUrl } from "~/lib/site";

const page = (url: string, updated: string, images: string[]) => `  <url>
    <loc>${url}</loc>
    <lastmod>${updated}</lastmod>
${images
  .map(
    (src) =>
      `    <image:image><image:loc>${SITE}${src}</image:loc></image:image>`,
  )
  .join("\n")}
  </url>`;

/** Built from the project list, so new projects appear on their own. */
export function GET() {
  const pages = [
    page(
      `${SITE}/`,
      HOME_UPDATED,
      PROJECTS.map((p) => p.wide),
    ),
    ...PROJECTS.map((p) =>
      page(
        projectUrl(p),
        p.updated,
        p.chapters.flatMap((c) => (c.image ? [c.image.src] : [])),
      ),
    ),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
