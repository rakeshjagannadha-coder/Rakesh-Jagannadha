import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");
const metadataPath = path.join(rootDir, "src", "data", "seoMetadata.json");

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toAbsoluteUrl(url, baseUrl) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${baseUrl}${url.startsWith("/") ? url : `/${url}`}`;
}

function buildHomepagePrerenderHtml(site, publishedProjects) {
  const projectLinksHtml = publishedProjects
    .map((p) => {
      const url = `/projects/${escapeHtml(p.slug)}`;
      const liveHtml = p.liveUrl
        ? `<p><a href="${escapeHtml(p.liveUrl)}" rel="noopener noreferrer">Visit ${escapeHtml(p.title)} Website</a></p>`
        : "";
      const githubHtml = p.githubUrl
        ? `<p><a href="${escapeHtml(p.githubUrl)}" rel="noopener noreferrer">GitHub Repository</a></p>`
        : "";
      return `
        <article>
          <h3><a href="${url}">${escapeHtml(p.title)}</a></h3>
          <img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.altText || p.title)}" width="1200" height="750" loading="lazy" />
          <p>${escapeHtml(p.summary)}</p>
          ${liveHtml}
          ${githubHtml}
          <p><a href="${url}">View ${escapeHtml(p.title)} Details</a></p>
        </article>`;
    })
    .join("\n");

  const socialLinksHtml = site.person.sameAs
    .map((url) => `<li><a href="${escapeHtml(url)}" rel="noopener noreferrer">${escapeHtml(url)}</a></li>`)
    .join("\n");

  return `<div style="background:#FAF8F5;color:#171717;font-family:Georgia,serif;padding:48px 24px;max-width:960px;margin:0 auto;line-height:1.6;">
    <header>
      <p>Hey.</p>
      <h1>I'm Rakesh.</h1>
      <h2>I think a lot. I build. I'm just getting started.</h2>
      <p>${escapeHtml(site.person.description)}</p>
    </header>
    <main>
      <section id="intro">
        <h2>About Rakesh Jagannadha</h2>
        <p>Rakesh Jagannadha (${escapeHtml(site.person.additionalName)}) works in branding and marketing from ${escapeHtml(site.person.homeLocation.name)} (${escapeHtml(site.person.homeLocation.alternateName)}), with experiences across Vizag and Bangalore.</p>
      </section>
      <section id="shaped-me">
        <h2>Things That Shaped Me</h2>
        <ul>
          <li><strong>Vizag</strong> — The city where I grew up. The place I still call home.</li>
          <li><strong>Bangalore</strong> — The city that pushed me out of my comfort zone and changed how I look at work and life.</li>
          <li><strong>Movies</strong> — I enjoy movies for the stories, the emotions and all the little details.</li>
          <li><strong>Podcasts</strong> — Some conversations leave you thinking long after they&#39;ve ended.</li>
          <li><strong>Startups</strong> — I like the energy of people trying to build something from scratch.</li>
        </ul>
      </section>
      <section id="things-ive-built">
        <h2>Things I've Built</h2>
        ${projectLinksHtml}
      </section>
      <section id="contact-chapter">
        <h2>Connect with Rakesh Jagannadha</h2>
        <p>Email: <a href="mailto:${escapeHtml(site.person.email)}">${escapeHtml(site.person.email)}</a></p>
        <ul>${socialLinksHtml}</ul>
      </section>
    </main>
  </div>`;
}

function buildProjectJsonLd(site, project) {
  const baseUrl = site.url;
  const projectUrl = `${baseUrl}/projects/${project.slug}`;
  const schemaType = project.schemaType || "CreativeWork";
  const description = project.metaDescription || project.summary.split("\n")[0];

  const projectEntity = {
    "@type": schemaType,
    "@id": `${projectUrl}#project`,
    name: project.title,
    description,
    url: projectUrl,
    image: toAbsoluteUrl(project.imageUrl, baseUrl) || site.ogImage,
    inLanguage: site.language,
    creator: { "@id": site.person.id },
    author: { "@id": site.person.id },
  };

  if (schemaType === "SoftwareApplication" || schemaType === "WebApplication") {
    if (project.applicationCategory) projectEntity.applicationCategory = project.applicationCategory;
    if (project.operatingSystem) projectEntity.operatingSystem = project.operatingSystem;
  }

  const sameAsLinks = [];
  if (project.liveUrl) {
    sameAsLinks.push(project.liveUrl);
    if (schemaType === "SoftwareApplication" || schemaType === "WebApplication") {
      projectEntity.installUrl = project.liveUrl;
    }
  }
  if (project.githubUrl) {
    sameAsLinks.push(project.githubUrl);
    if (schemaType === "SoftwareApplication" || schemaType === "WebApplication") {
      projectEntity.codeRepository = project.githubUrl;
    }
  }
  if (sameAsLinks.length > 0) {
    projectEntity.sameAs = sameAsLinks;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": site.person.id,
        name: site.person.name,
        alternateName: site.person.alternateNames,
        additionalName: site.person.additionalName,
        url: `${baseUrl}/`,
        sameAs: site.person.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: `${baseUrl}/`,
        name: site.name,
        publisher: { "@id": site.person.id },
      },
      {
        "@type": "WebPage",
        "@id": `${projectUrl}#webpage`,
        url: projectUrl,
        name: `${project.title} — Built by Rakesh Jagannadha`,
        description,
        inLanguage: site.language,
        isPartOf: { "@id": `${baseUrl}/#website` },
        author: { "@id": site.person.id },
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
      projectEntity,
    ],
  };
}

function buildProjectPrerenderHtml(site, project, allProjects) {
  const otherProjectsHtml = allProjects
    .filter((p) => p.slug !== project.slug)
    .map(
      (p) =>
        `<li><a href="/projects/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.metaDescription || p.summary)}</li>`
    )
    .join("\n");

  return `<div style="background:#FAF8F5;color:#171717;font-family:Georgia,serif;padding:48px 24px;max-width:768px;margin:0 auto;line-height:1.6;">
    <nav aria-label="Breadcrumb">
      <a href="/">Rakesh Jagannadha</a> / <a href="/#things-ive-built">Things I've Built</a> / <span>${escapeHtml(project.title)}</span>
    </nav>
    <main>
      <article>
        <p>Built by <a href="/">Rakesh Jagannadha</a></p>
        <h1>${escapeHtml(project.title)}</h1>
        <img src="${escapeHtml(project.imageUrl)}" alt="${escapeHtml(project.altText || project.title)}" width="1200" height="750" />
        <h2>About this project</h2>
        <p>${escapeHtml(project.summary)}</p>
        ${project.liveUrl ? `<p><a href="${escapeHtml(project.liveUrl)}" rel="noopener noreferrer">Visit ${escapeHtml(project.title)} Website</a></p>` : ""}
        ${project.githubUrl ? `<p><a href="${escapeHtml(project.githubUrl)}" rel="noopener noreferrer">View Repository on GitHub</a></p>` : ""}
        <p><a href="/#things-ive-built">Back to All Projects</a></p>
      </article>
      <section>
        <h2>More Things I&#39;ve Built</h2>
        <ul>${otherProjectsHtml}</ul>
      </section>
    </main>
  </div>`;
}

function buildNotFoundPrerenderHtml() {
  return `<div style="background:#FAF8F5;color:#171717;font-family:Georgia,serif;padding:64px 24px;max-width:640px;margin:0 auto;text-align:center;line-height:1.6;">
    <p>Error 404</p>
    <h1>Hmm, couldn&#39;t find this page.</h1>
    <p>It might have moved, or maybe the link has a typo.</p>
    <p><a href="/">Back to home</a></p>
  </div>`;
}

function replaceMetaOrLink(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function generateSitemapXml(site, publishedProjects) {
  const today = new Date().toISOString().slice(0, 10);
  const projectUrls = publishedProjects
    .map(
      (p) => `  <url>
    <loc>${escapeHtml(site.url)}/projects/${escapeHtml(p.slug)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${escapeHtml(toAbsoluteUrl(p.imageUrl, site.url))}</image:loc>
      <image:title>${escapeHtml(p.title)} — Built by Rakesh Jagannadha</image:title>
    </image:image>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeHtml(site.url)}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${escapeHtml(site.ogImage)}</image:loc>
      <image:title>Rakesh Jagannadha — Personal Website</image:title>
    </image:image>
  </url>
${projectUrls}
</urlset>
`;
}

function run() {
  if (!fs.existsSync(distDir)) {
    throw new Error("dist/ directory does not exist. Run vite build first.");
  }

  const rawMetadata = JSON.parse(fs.readFileSync(metadataPath, "utf8"));
  const { site, projects } = rawMetadata;
  const publishedProjects = projects.filter((p) => p.published !== false);

  const distIndexPath = path.join(distDir, "index.html");
  const baseHtml = fs.readFileSync(distIndexPath, "utf8");

  // 1. Inject semantic initial HTML into dist/index.html for non-JS crawlers & faster FCP
  const homeRootHtml = buildHomepagePrerenderHtml(site, publishedProjects);
  const updatedHomeHtml = baseHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${homeRootHtml}</div>`
  );
  fs.writeFileSync(distIndexPath, updatedHomeHtml, "utf8");

  // 2. Generate static prerendered HTML files for every published project
  for (const project of publishedProjects) {
    const projectUrl = `${site.url}/projects/${project.slug}`;
    const title = `${project.title} — Built by Rakesh Jagannadha`;
    const description = project.metaDescription || project.summary.split("\n")[0];
    const image = toAbsoluteUrl(project.imageUrl, site.url) || site.ogImage;
    const imageAlt = project.altText || `${project.title} by Rakesh Jagannadha`;
    const jsonLd = JSON.stringify(buildProjectJsonLd(site, project), null, 2);

    let pageHtml = baseHtml;
    pageHtml = replaceMetaOrLink(pageHtml, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bname="description"[^>]*>/,
      `<meta name="description" content="${escapeHtml(description)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<link[^>]*\brel="canonical"[^>]*>/,
      `<link rel="canonical" href="${escapeHtml(projectUrl)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bproperty="og:url"[^>]*>/,
      `<meta property="og:url" content="${escapeHtml(projectUrl)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bproperty="og:title"[^>]*>/,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bproperty="og:description"[^>]*>/,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bproperty="og:image"[^>]*>/,
      `<meta property="og:image" content="${escapeHtml(image)}" />`
    );
    pageHtml = pageHtml
      .replace(/<meta[^>]*\bproperty="og:image:type"[^>]*>\s*/g, "")
      .replace(/<meta[^>]*\bproperty="og:image:width"[^>]*>\s*/g, "")
      .replace(/<meta[^>]*\bproperty="og:image:height"[^>]*>\s*/g, "");
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bproperty="og:image:alt"[^>]*>/,
      `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bname="twitter:url"[^>]*>/,
      `<meta name="twitter:url" content="${escapeHtml(projectUrl)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bname="twitter:title"[^>]*>/,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bname="twitter:description"[^>]*>/,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bname="twitter:image"[^>]*>/,
      `<meta name="twitter:image" content="${escapeHtml(image)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<meta[^>]*\bname="twitter:image:alt"[^>]*>/,
      `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`
    );
    pageHtml = replaceMetaOrLink(
      pageHtml,
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${jsonLd}\n    </script>`
    );

    const projectRootHtml = buildProjectPrerenderHtml(site, project, publishedProjects);
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${projectRootHtml}</div>`);

    const targetDir = path.join(distDir, "projects", project.slug);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, "index.html"), pageHtml, "utf8");
  }

  // 3. Generate static dist/404.html so Vercel serves true HTTP 404 with branded fallback
  let notFoundHtml = baseHtml;
  notFoundHtml = replaceMetaOrLink(
    notFoundHtml,
    /<title>[\s\S]*?<\/title>/,
    `<title>Page Not Found | ${escapeHtml(site.name)}</title>`
  );
  notFoundHtml = replaceMetaOrLink(
    notFoundHtml,
    /<meta[^>]*\bname="robots"[^>]*>/,
    `<meta name="robots" content="noindex, nofollow" />`
  );
  notFoundHtml = notFoundHtml.replace(/<link[^>]*\brel="canonical"[^>]*>\s*/g, "");
  notFoundHtml = notFoundHtml.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "");
  notFoundHtml = notFoundHtml.replace('<div id="root"></div>', `<div id="root">${buildNotFoundPrerenderHtml()}</div>`);
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

  // 4. Sync sitemap.xml in both dist/ and public/
  const sitemapContent = generateSitemapXml(site, publishedProjects);
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapContent, "utf8");
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapContent, "utf8");

  console.log(
    `Prerendered homepage, ${publishedProjects.length} project pages, and 404.html into dist/.`
  );
}

run();
