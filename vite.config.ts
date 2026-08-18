import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function projectsApiPlugin(): Plugin {
  return {
    name: 'projects-api-plugin',
    configureServer(server) {
      // Serve static images directly from public directory
      server.middlewares.use((req, res, next) => {
        if (req.url && (req.url.startsWith('/projects/') || req.url.startsWith('/images/'))) {
          const cleanUrl = req.url.split('?')[0];
          const filePath = path.resolve(__dirname, 'public', cleanUrl.replace(/^\//, ''));
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            const mimeTypes: Record<string, string> = {
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.png': 'image/png',
              '.webp': 'image/webp',
              '.svg': 'image/svg+xml',
              '.gif': 'image/gif',
            };
            res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            const stream = fs.createReadStream(filePath);
            stream.pipe(res);
            return;
          }
        }
        next();
      });

      server.middlewares.use('/api/projects', (req, res) => {
        const filePath = path.resolve(__dirname, 'src/data/projects.json');
        const projectsImagesDir = path.resolve(__dirname, 'public/projects');
        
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
          const chunks: Buffer[] = [];
          req.on('data', chunk => {
            chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
          });
          req.on('end', () => {
            try {
              const body = Buffer.concat(chunks).toString('utf-8');
              const parsed = JSON.parse(body);
              
              if (!Array.isArray(parsed)) {
                throw new Error('Payload must be an array of projects');
              }

              if (!fs.existsSync(projectsImagesDir)) {
                fs.mkdirSync(projectsImagesDir, { recursive: true });
              }

              // Process each project to convert base64 images into physical disk files
              const processed = parsed.map((item: any, index: number) => {
                if (item.imageUrl && typeof item.imageUrl === 'string' && item.imageUrl.startsWith('data:image/')) {
                  const match = item.imageUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
                  if (match) {
                    let ext = match[1].toLowerCase();
                    if (ext === 'jpeg') ext = 'jpg';
                    if (ext === 'svg+xml') ext = 'svg';
                    const base64Data = match[2];
                    const safeTitle = (item.title || `project-${index + 1}`).toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 30);
                    const fileName = `${safeTitle}-${Date.now().toString(36)}.${ext}`;
                    const targetImagePath = path.join(projectsImagesDir, fileName);
                    
                    fs.writeFileSync(targetImagePath, Buffer.from(base64Data, 'base64'));
                    return {
                      ...item,
                      imageUrl: `/projects/${fileName}`
                    };
                  }
                }
                return item;
              });

              const dir = path.dirname(filePath);
              if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
              }
              fs.writeFileSync(filePath, JSON.stringify(processed, null, 2), 'utf-8');
              
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, projects: processed }));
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
