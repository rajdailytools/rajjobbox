import { ARTICLES } from '../data/articles.ts';
import { CATEGORIES } from '../data/categories.ts';
import { COUNTRIES } from '../data/countries.ts';
import { EXAMS } from '../data/exams.ts';
import { TOOLS } from '../data/tools.ts';

const BASE_URL = 'https://rajjobbox.online';

export function buildSitemapXml(): string {
  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/countries', priority: '0.9', changefreq: 'weekly' },
    { path: '/categories', priority: '0.9', changefreq: 'weekly' },
    { path: '/tools', priority: '0.9', changefreq: 'weekly' },
    { path: '/government-exams', priority: '0.8', changefreq: 'weekly' },
    { path: '/private-jobs', priority: '0.8', changefreq: 'weekly' },
    { path: '/career-guides', priority: '0.8', changefreq: 'monthly' },
    { path: '/about', priority: '0.6', changefreq: 'monthly' },
    { path: '/contact', priority: '0.6', changefreq: 'monthly' },
  ];

  // Only include /articles if there are published articles (avoid empty thin pages)
  const publishedArticles = ARTICLES.filter((a) => a.status === 'published');
  if (publishedArticles.length > 0) {
    staticRoutes.push({ path: '/articles', priority: '0.8', changefreq: 'weekly' });
  }

  const dynamicRoutes: { path: string; priority: string; changefreq: string }[] = [
    ...COUNTRIES.filter((c) => c.status === 'published').map((c) => ({
      path: `/country/${c.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...CATEGORIES.filter((cat) => cat.status === 'published').map((cat) => ({
      path: `/category/${cat.slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
    ...EXAMS.filter((ex) => ex.status === 'published').map((ex) => ({
      path: `/exam/${ex.slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
    ...TOOLS.filter((t) => t.status === 'published').map((t) => ({
      path: `/tool/${t.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...publishedArticles.map((art) => ({
      path: `/article/${art.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
    })),
  ];

  // Deduplicate URLs strictly
  const seen = new Set<string>();
  const all = [...staticRoutes, ...dynamicRoutes].filter((r) => {
    if (seen.has(r.path)) return false;
    seen.add(r.path);
    return true;
  });

  const today = new Date().toISOString().slice(0, 10);
  const urlsXml = all
    .map(
      (entry) => `  <url>
    <loc>${BASE_URL}${entry.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

export function buildRobotsTxt(): string {
  return `User-agent: *
Allow: /
Disallow: /search

Sitemap: ${BASE_URL}/sitemap.xml
`;
}
