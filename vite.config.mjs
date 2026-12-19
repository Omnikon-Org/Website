import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readFileSync, existsSync } from 'fs';

// Injects shared nav and footer partials at dev and build time so pages cannot drift.
function partialsPlugin() {
  return {
    name: 'omnikon-partials',
    transformIndexHtml(html) {
      const nav = readFileSync(resolve(import.meta.dirname, 'src/partials/nav.html'), 'utf-8');
      const footer = readFileSync(resolve(import.meta.dirname, 'src/partials/footer.html'), 'utf-8');
      return html
        .replace('<!-- @partial:nav -->', nav)
        .replace('<!-- @partial:footer -->', footer);
    }
  };
}

// Mirrors vercel.json clean URL rewrites in local Vite dev server.
function pagesRewritePlugin() {
  return {
    name: 'pages-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [rawPath, query] = req.url.split('?');
        const q = query ? `?${query}` : '';
        const cleanPath = rawPath.replace(/\.html$/, '');

        const refMatch = cleanPath.match(/^\/omnikon-ref-([^/]+)$/);
        if (refMatch) {
          req.url = `/pages/r.html?id=${refMatch[1]}`;
        } else if (cleanPath === '/' || cleanPath === '/index') {
          req.url = '/pages/index.html' + q;
        } else if (!cleanPath.startsWith('/pages/') && !cleanPath.startsWith('/assets/') && !cleanPath.startsWith('/src/') && !cleanPath.startsWith('/@') && !/\.[a-z0-9]+$/i.test(rawPath)) {
          const candidate = resolve(import.meta.dirname, `pages${cleanPath}.html`);
          if (existsSync(candidate)) {
            req.url = `/pages${cleanPath}.html${q}`;
          }
        } else if (/^\/(?!pages\/)[^/]+\.html$/.test(rawPath)) {
          req.url = '/pages' + rawPath + q;
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [partialsPlugin(), pagesRewritePlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'pages/index.html'),
        about: resolve(import.meta.dirname, 'pages/about.html'),
        contact: resolve(import.meta.dirname, 'pages/contact.html'),
        privacy: resolve(import.meta.dirname, 'pages/privacy.html'),
        terms: resolve(import.meta.dirname, 'pages/terms.html'),
        blogs: resolve(import.meta.dirname, 'pages/blogs.html'),
        codeOfConduct: resolve(import.meta.dirname, 'pages/codeOfConduct.html'),
        faqs: resolve(import.meta.dirname, 'pages/faqs.html'),
        guidelines: resolve(import.meta.dirname, 'pages/guidelines.html'),
        licence: resolve(import.meta.dirname, 'pages/licence.html'),
        err404: resolve(import.meta.dirname, 'pages/404err.html'),
        projects: resolve(import.meta.dirname, 'pages/projects.html'),
        achievements: resolve(import.meta.dirname, 'pages/achievements.html'),
        ambassadors: resolve(import.meta.dirname, 'pages/ambassadors.html'),
        leaderboard: resolve(import.meta.dirname, 'pages/leaderboard.html'),
        r: resolve(import.meta.dirname, 'pages/r.html'),
        docs: resolve(import.meta.dirname, 'pages/docs.html'),
        blogOpenSource: resolve(import.meta.dirname, 'pages/blog/getting-started-open-source.html'),
        blogHackathon: resolve(import.meta.dirname, 'pages/blog/hackathon-guide-2026.html'),
        blogWebApps: resolve(import.meta.dirname, 'pages/blog/building-scalable-web-apps.html')
      }
    }
  }
});
