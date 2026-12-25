import { Link, Meta, Title } from "@solidjs/meta";
import { AUTHOR, SITE } from "~/lib/site";

/** Search and social tags for one public page. */
export default function Seo(props: {
  title: string;
  description: string;
  /** Path from the site root, with no trailing slash except for "/". */
  path: string;
  /** A 1200 × 630 card. */
  image: string;
  imageAlt: string;
  type?: "website" | "article";
  graph: object[];
}) {
  const url = SITE + props.path;
  const image = SITE + props.image;
  return (
    <>
      <Title>{props.title}</Title>
      <Meta name="description" content={props.description} />
      <Meta name="author" content={AUTHOR} />
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Link rel="canonical" href={url} />
      <Meta property="og:type" content={props.type ?? "website"} />
      <Meta property="og:site_name" content={AUTHOR} />
      <Meta property="og:locale" content="en_US" />
      <Meta property="og:url" content={url} />
      <Meta property="og:title" content={props.title} />
      <Meta property="og:description" content={props.description} />
      <Meta property="og:image" content={image} />
      <Meta property="og:image:width" content="1200" />
      <Meta property="og:image:height" content="630" />
      <Meta property="og:image:alt" content={props.imageAlt} />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={props.title} />
      <Meta name="twitter:description" content={props.description} />
      <Meta name="twitter:image" content={image} />
      <Meta name="twitter:image:alt" content={props.imageAlt} />
      <script
        type="application/ld+json"
        innerHTML={JSON.stringify({
          "@context": "https://schema.org",
          "@graph": props.graph,
        }).replace(/</g, "\\u003c")}
      />
    </>
  );
}
