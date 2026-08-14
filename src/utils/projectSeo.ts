import { Project } from "../data";

/**
 * Generates a clean, readable, URL-safe slug from a project title or existing slug.
 * Example: "Derma AI" -> "derma-ai", "Chill Bro" -> "chill-bro"
 */
export function getProjectSlug(project: { title: string; slug?: string }): string {
  if (project.slug && project.slug.trim()) {
    return project.slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }
  return project.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Finds a project from a list by its slug.
 */
export function findProjectBySlug(projects: Project[], slug: string): Project | undefined {
  const normalizedSlug = slug.toLowerCase().trim();
  return projects.find((p) => {
    // Exclude unpublished projects
    if (p.published === false) return false;
    return getProjectSlug(p) === normalizedSlug;
  });
}

/**
 * Generates the absolute canonical URL for a project.
 */
export function getProjectCanonicalUrl(project: Project): string {
  const slug = getProjectSlug(project);
  return `https://rakeshjagannadha.vercel.app/projects/${slug}`;
}

const DEFAULT_TITLE = "Rakesh Jagannadha | Brand Strategist, Curious Builder & Entrepreneur";
const DEFAULT_DESCRIPTION =
  "Rakesh Jagannadha is a brand strategist & curious builder exploring startups, branding, business psychology, AI, and ideas through personal notes & reflections.";
const DEFAULT_CANONICAL = "https://rakeshjagannadha.vercel.app/";
const DEFAULT_IMAGE = "https://rakeshjagannadha.vercel.app/social-preview.svg";

/**
 * Updates head meta tags dynamically for a specific project.
 */
export function setProjectMetaTags(project: Project): () => void {
  const slug = getProjectSlug(project);
  const title = `${project.title} | Rakesh Jagannadha`;
  const description = project.summary;
  const canonicalUrl = `https://rakeshjagannadha.vercel.app/projects/${slug}`;
  const imageUrl = project.imageUrl && !project.imageUrl.startsWith("data:")
    ? project.imageUrl
    : DEFAULT_IMAGE;

  // Set document title
  document.title = title;

  // Set meta description
  updateMetaTag("name", "description", description);

  // Set canonical link
  let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!linkCanonical) {
    linkCanonical = document.createElement("link");
    linkCanonical.setAttribute("rel", "canonical");
    document.head.appendChild(linkCanonical);
  }
  linkCanonical.setAttribute("href", canonicalUrl);

  // Open Graph
  updateMetaTag("property", "og:title", title);
  updateMetaTag("property", "og:description", description);
  updateMetaTag("property", "og:url", canonicalUrl);
  updateMetaTag("property", "og:image", imageUrl);
  updateMetaTag("property", "og:type", "article");

  // Twitter / X
  updateMetaTag("name", "twitter:title", title);
  updateMetaTag("name", "twitter:description", description);
  updateMetaTag("name", "twitter:url", canonicalUrl);
  updateMetaTag("name", "twitter:image", imageUrl);

  // Injected JSON-LD structured data for the Project
  const scriptId = "project-json-ld";
  let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement("script");
    jsonLdScript.id = scriptId;
    jsonLdScript.type = "application/ld+json";
    document.head.appendChild(jsonLdScript);
  }

  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonicalUrl}#software`,
    name: project.title,
    description: project.summary,
    url: canonicalUrl,
    image: imageUrl,
    applicationCategory: "WebApplication",
    operatingSystem: "All",
    author: {
      "@type": "Person",
      "@id": "https://rakeshjagannadha.vercel.app/#person",
      name: "Rakesh Jagannadha",
      url: "https://rakeshjagannadha.vercel.app/",
      jobTitle: "Brand Strategist & Builder",
    },
    creator: {
      "@type": "Person",
      "@id": "https://rakeshjagannadha.vercel.app/#person",
      name: "Rakesh Jagannadha",
    },
  };

  if (project.githubUrl) {
    structuredData.codeRepository = project.githubUrl;
  }

  jsonLdScript.textContent = JSON.stringify(structuredData);

  // Return cleanup function that restores homepage SEO
  return () => {
    restoreDefaultMetaTags();
  };
}

/**
 * Restores homepage master SEO meta tags.
 */
export function restoreDefaultMetaTags(): void {
  document.title = DEFAULT_TITLE;
  updateMetaTag("name", "description", DEFAULT_DESCRIPTION);

  const linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (linkCanonical) {
    linkCanonical.setAttribute("href", DEFAULT_CANONICAL);
  }

  updateMetaTag("property", "og:title", "Rakesh Jagannadha");
  updateMetaTag("property", "og:description", "I think a lot. I build. I'm just getting started.");
  updateMetaTag("property", "og:url", DEFAULT_CANONICAL);
  updateMetaTag("property", "og:image", "/social-preview.svg");
  updateMetaTag("property", "og:type", "website");

  updateMetaTag("name", "twitter:title", "Rakesh Jagannadha");
  updateMetaTag("name", "twitter:description", "I think a lot. I build. I'm just getting started.");
  updateMetaTag("name", "twitter:url", DEFAULT_CANONICAL);
  updateMetaTag("name", "twitter:image", "/social-preview.svg");

  const projectScript = document.getElementById("project-json-ld");
  if (projectScript) {
    projectScript.remove();
  }
}

function updateMetaTag(keyType: "name" | "property", keyName: string, content: string): void {
  let meta = document.querySelector(`meta[${keyType}="${keyName}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(keyType, keyName);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}
