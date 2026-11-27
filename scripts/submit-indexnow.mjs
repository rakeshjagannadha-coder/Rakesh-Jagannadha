import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const metadataPath = path.join(rootDir, "src", "data", "seoMetadata.json");

const INDEXNOW_KEY = "8f4a2c9e1b7d4063a5c8e2f1904b6d3a";

async function submitIndexNow() {
  const { site, projects } = JSON.parse(fs.readFileSync(metadataPath, "utf8"));
  const host = new URL(site.url).host;
  const keyLocation = `${site.url}/${INDEXNOW_KEY}.txt`;

  const urlList = [
    `${site.url}/`,
    ...projects
      .filter((p) => p.published !== false)
      .map((p) => `${site.url}/projects/${p.slug}`),
  ];

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`IndexNow submission failed (${response.status}): ${text}`);
  }

  console.log(`IndexNow pinged successfully (${response.status}) for ${urlList.length} URLs.`);
}

submitIndexNow().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
