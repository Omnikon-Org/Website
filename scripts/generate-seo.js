const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.omnikonhub.com';
const today = new Date().toISOString().split('T')[0];

const routes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/work', priority: '0.9', changefreq: 'weekly' },
  { path: '/work/issueswipe', priority: '0.8', changefreq: 'monthly' },
  { path: '/work/astrodex', priority: '0.8', changefreq: 'monthly' },
  { path: '/work/cntrl', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/blogs', priority: '0.8', changefreq: 'weekly' },
  { path: '/docs', priority: '0.7', changefreq: 'monthly' },
  { path: '/community/achievements', priority: '0.7', changefreq: 'weekly' },
  { path: '/community/hackathon', priority: '0.7', changefreq: 'weekly' },
  { path: '/community/guidelines', priority: '0.5', changefreq: 'monthly' },
  { path: '/community/codeOfConduct', priority: '0.5', changefreq: 'monthly' },
  { path: '/faqs', priority: '0.6', changefreq: 'monthly' },
  { path: '/licence', priority: '0.4', changefreq: 'yearly' },
  { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
  { path: '/blog/building-scalable-web-apps', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/getting-started-open-source', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog/hackathon-guide-2026', priority: '0.7', changefreq: 'monthly' },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${BASE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /pages/r.html

Sitemap: ${BASE_URL}/sitemap.xml
`;

const publicDir = path.join(__dirname, '..', 'public');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt);
console.log('Generated public/sitemap.xml and public/robots.txt for', BASE_URL);
