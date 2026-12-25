import { PROJECTS, type Project } from "./projects";

export const SITE = "https://miroslavmitrovic.rs";
export const AUTHOR = "Miroslav Mitrović";
export const PROFILES = [
  "https://github.com/stain-win",
  "https://www.linkedin.com/in/miroslav-mitrovi%C4%87-573a0529/",
];
/** When the homepage's content last changed. */
export const HOME_UPDATED = "2026-12-25";

export const projectUrl = (project: Project) =>
  `${SITE}/work/${project.slug}`;

const PERSON = { "@id": `${SITE}/#person` };
const WEBSITE = { "@id": `${SITE}/#website` };

/** Structured data for the homepage. */
export const homeGraph = (title: string, description: string) => [
  {
    "@type": "Person",
    ...PERSON,
    name: AUTHOR,
    url: `${SITE}/`,
    image: `${SITE}/icon-512.png`,
    email: "mailto:hello@miroslavmitrovic.rs",
    jobTitle: "Web Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Belgrade",
      addressCountry: "RS",
    },
    knowsAbout: ["TypeScript", "SolidJS", "Angular", "GSAP", "Three.js", "WebGL"],
    sameAs: PROFILES,
  },
  {
    "@type": "WebSite",
    ...WEBSITE,
    url: `${SITE}/`,
    name: AUTHOR,
    publisher: PERSON,
    inLanguage: "en",
  },
  {
    "@type": "ProfilePage",
    "@id": `${SITE}/#page`,
    url: `${SITE}/`,
    name: title,
    description,
    dateModified: HOME_UPDATED,
    isPartOf: WEBSITE,
    mainEntity: PERSON,
    inLanguage: "en",
  },
  {
    "@type": "ItemList",
    name: "Selected work",
    itemListElement: PROJECTS.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: project.title,
      url: projectUrl(project),
    })),
  },
];

/** Structured data for a project's page. */
export const projectGraph = (project: Project, title: string) => {
  const url = projectUrl(project);
  const about = { "@id": `${url}#project` };
  return [
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: title,
      description: project.blurb,
      dateModified: project.updated,
      primaryImageOfPage: `${url}-og.jpg`,
      isPartOf: WEBSITE,
      author: PERSON,
      mainEntity: about,
      breadcrumb: { "@id": `${url}#breadcrumb` },
      inLanguage: "en",
    },
    {
      ...about,
      name: project.title,
      description: project.blurb,
      url: project.href,
      image: project.chapters.flatMap((c) =>
        c.image ? [`${SITE}${c.image.src}`] : [],
      ),
      author: { "@type": "Person", ...PERSON, name: AUTHOR, url: `${SITE}/` },
      ...project.schema,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: AUTHOR, item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: project.title, item: url },
      ],
    },
  ];
};
