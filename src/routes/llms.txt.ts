import { PROJECTS } from "~/lib/projects";
import { AUTHOR, PROFILES, projectUrl } from "~/lib/site";

/** A plain-text summary of the site for AI assistants (llmstxt.org). */
export function GET() {
  return new Response(
    `# ${AUTHOR}

> Web developer in Belgrade, Serbia. Builds sites and apps with a focus on type, motion and 3D.

## Projects

${PROJECTS.map((p) => `- [${p.title}](${projectUrl(p)}): ${p.blurb} Project link: ${p.href}`).join("\n")}

## Contact

- Email: hello@miroslavmitrovic.rs
${PROFILES.map((url) => `- ${url}`).join("\n")}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
