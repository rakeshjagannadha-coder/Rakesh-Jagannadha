import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function generateSitemap(projects: Array<{ title: string; slug?: string; published?: boolean }>) {
  try {
    const sitemapPath = path.resolve(__dirname, 'public/sitemap.xml');
    const published = Array.isArray(projects) ? projects.filter(p => p && p.published !== false) : [];
    const today = new Date().toISOString().split('T')[0];
    const urls = [
      `  <url>\n    <loc>https://rakeshjagannadha.vercel.app/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
      ...published.map(p => {
        const rawSlug = p.slug && p.slug.trim() ? p.slug : (p.title || '');
        const slug = rawSlug.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        return `  <url>\n    <loc>https://rakeshjagannadha.vercel.app/projects/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
      })
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
    fs.writeFileSync(sitemapPath, xml, 'utf-8');
  } catch (err) {
    console.warn('Could not auto-generate sitemap.xml:', err);
  }
}

function projectsApiPlugin(): Plugin {
  return {
    name: 'projects-api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/projects', (req, res) => {
        const filePath = path.resolve(__dirname, 'src/data/projects.json');
        
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf-8');
            res.end(data || '[]');
          } else {
            res.end('[]');
          }
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body);
              const dir = path.dirname(filePath);
              if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
              }
              fs.writeFileSync(filePath, JSON.stringify(parsed, null, 2), 'utf-8');
              if (Array.isArray(parsed)) {
                generateSitemap(parsed);
              }
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, count: Array.isArray(parsed) ? parsed.length : 0 }));
            } catch (err) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: String(err) }));
            }
          });
          return;
        }

        res.statusCode = 404;
        res.end();
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), projectsApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
