import { Project, SITE_CONFIG } from "../data";

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonicalLink(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function removeCanonicalLink() {
  const link = document.querySelector('link[rel="canonical"]');
  if (link) {
    link.remove();
  }
}

function removeDynamicJsonLd() {
  const existing = document.getElementById("dynamic-seo-jsonld");
  if (existing) {
    existing.remove();
  }
}

function setDynamicJsonLd(data: Record<string, unknown>) {
  removeDynamicJsonLd();
  const script = document.createElement("script");
  script.id = "dynamic-seo-jsonld";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

function toAbsoluteImageUrl(imageUrl?: string): string {
  if (!imageUrl) return SITE_CONFIG.ogImage;
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) return imageUrl;
  return `${SITE_CONFIG.url}${imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`}`;
}

export function buildProjectEntitySchema(project: Project) {
  const baseUrl = SITE_CONFIG.url;
  const projectUrl = `${baseUrl}/projects/${project.slug}`;
  const schemaType = project.schemaType || "CreativeWork";
  const description = project.metaDescription || project.summary.split("\n")[0];

  const entity: Record<string, unknown> = {
    "@type": schemaType,
    "@id": `${projectUrl}#project`,
    name: project.title,
    description,
    url: projectUrl,
    image: toAbsoluteImageUrl(project.imageUrl),
    inLanguage: SITE_CONFIG.language,
    creator: { "@id": SITE_CONFIG.person.id },
    author: { "@id": SITE_CONFIG.person.id },
  };

  if (schemaType === "SoftwareApplication" || schemaType === "WebApplication") {
    if (project.applicationCategory) {
      entity.applicationCategory = project.applicationCategory;
    }
    if (project.operatingSystem) {
      entity.operatingSystem = project.operatingSystem;
    }
  }

  const sameAsLinks: string[] = [];
  if (project.liveUrl) {
    sameAsLinks.push(project.liveUrl);
    if (schemaType === "SoftwareApplication" || schemaType === "WebApplication") {
      entity.installUrl = project.liveUrl;
    }
  }
  if (project.githubUrl) {
    sameAsLinks.push(project.githubUrl);
    if (schemaType === "SoftwareApplication" || schemaType === "WebApplication") {
      entity.codeRepository = project.githubUrl;
    }
  }
  if (sameAsLinks.length > 0) {
    entity.sameAs = sameAsLinks;
  }

  return entity;
}

export function applySeoForHome() {
  const canonicalUrl = `${SITE_CONFIG.url}/`;
  document.title = SITE_CONFIG.title;

  setMetaTag("name", "description", SITE_CONFIG.description);
  setMetaTag(
    "name",
    "robots",
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  );
  setCanonicalLink(canonicalUrl);

  setMetaTag("property", "og:type", "website");
  setMetaTag("property", "og:url", canonicalUrl);
  setMetaTag("property", "og:title", SITE_CONFIG.title);
  setMetaTag("property", "og:description", SITE_CONFIG.description);
  setMetaTag("property", "og:image", SITE_CONFIG.ogImage);
  setMetaTag("property", "og:image:alt", SITE_CONFIG.ogImageAlt);

  setMetaTag("name", "twitter:url", canonicalUrl);
  setMetaTag("name", "twitter:title", SITE_CONFIG.title);
  setMetaTag("name", "twitter:description", SITE_CONFIG.description);
  setMetaTag("name", "twitter:image", SITE_CONFIG.ogImage);
  setMetaTag("name", "twitter:image:alt", SITE_CONFIG.ogImageAlt);

  removeDynamicJsonLd();
}

export function applySeoForProject(project: Project) {
  const baseUrl = SITE_CONFIG.url;
  const projectUrl = `${baseUrl}/projects/${project.slug}`;
  const title = `${project.title} — Built by Rakesh Jagannadha`;
  const description =
    project.metaDescription ||
    `${project.title} by Rakesh Jagannadha. ${project.summary.slice(0, 120)}`;
  const image = toAbsoluteImageUrl(project.imageUrl);
  const imageAlt = project.altText || `${project.title} by Rakesh Jagannadha`;

  document.title = title;

  setMetaTag("name", "description", description);
  setMetaTag(
    "name",
    "robots",
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  );
  setCanonicalLink(projectUrl);

  setMetaTag("property", "og:type", "website");
  setMetaTag("property", "og:url", projectUrl);
  setMetaTag("property", "og:title", title);
  setMetaTag("property", "og:description", description);
  setMetaTag("property", "og:image", image);
  setMetaTag("property", "og:image:alt", imageAlt);

  setMetaTag("name", "twitter:url", projectUrl);
  setMetaTag("name", "twitter:title", title);
  setMetaTag("name", "twitter:description", description);
  setMetaTag("name", "twitter:image", image);
  setMetaTag("name", "twitter:image:alt", imageAlt);

  setDynamicJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${projectUrl}#webpage`,
        url: projectUrl,
        name: title,
        description,
        inLanguage: SITE_CONFIG.language,
        isPartOf: { "@id": `${baseUrl}/#website` },
        author: { "@id": SITE_CONFIG.person.id },
        mainEntity: { "@id": `${projectUrl}#project` },
        breadcrumb: { "@id": `${projectUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${projectUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Rakesh Jagannadha",
            item: `${baseUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Things I've Built",
            item: `${baseUrl}/#things-ive-built`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
      buildProjectEntitySchema(project),
    ],
  });
}

export function applySeoForNotFound() {
  document.title = "Page Not Found | Rakesh Jagannadha";
  setMetaTag(
    "name",
    "description",
    "The requested page could not be found on the personal website of Rakesh Jagannadha."
  );
  setMetaTag("name", "robots", "noindex, nofollow");
  removeCanonicalLink();
  removeDynamicJsonLd();
}
