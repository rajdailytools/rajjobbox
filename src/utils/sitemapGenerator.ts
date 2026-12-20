import { CATEGORIES } from '../data/categories.ts';
import { COUNTRIES } from '../data/countries.ts';
import { TOOL_CATEGORIES } from '../data/toolCategories.ts';
import { TOOLS } from '../data/tools.ts';

const BASE_URL = 'https://rajjobbox.online';

export function buildSitemapXml(): string {
  const publishedCountries = COUNTRIES.filter((c) => c.status === 'published');
  const publishedToolCategories = TOOL_CATEGORIES.filter((tc) => tc.status === 'published');
  const publishedCategories = CATEGORIES.filter((cat) => cat.status === 'published');
  const publishedTools = TOOLS.filter((t) => t.status === 'published');
  const toolSlugSet = new Set(publishedTools.map((t) => t.slug));

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/countries', priority: '0.9', changefreq: 'weekly' },
    { path: '/categories', priority: '0.9', changefreq: 'weekly' },
    { path: '/tools', priority: '0.9', changefreq: 'weekly' },
    { path: '/about', priority: '0.6', changefreq: 'monthly' },
    { path: '/contact', priority: '0.6', changefreq: 'monthly' },
  ];

  // Only include country pages that have at least one published tool
  const countryRoutes = publishedCountries
    .filter((c) =>
      publishedTools.some(
        (t) => t.countryRelevantSlugs === 'all' || t.countryRelevantSlugs.includes(c.slug)
      )
    )
    .map((c) => ({
      path: `/country/${c.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
    }));

  // Only include published 15 main tool categories with at least 1 real tool
  const toolCategoryRoutes = publishedToolCategories
    .filter((tc) => tc.toolSlugs.some((slug) => toolSlugSet.has(slug)))
    .map((tc) => ({
      path: `/category/${tc.slug}`,
      priority: '0.85',
      changefreq: 'weekly',
    }));

  // Keep existing non-empty sector categories
  const categoryRoutes = publishedCategories
    .filter((cat) => publishedCountries.some((c) => c.categorySlugs.includes(cat.slug)))
    .map((cat) => ({
      path: `/category/${cat.slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    }));

  const toolRoutes = publishedTools.map((t) => ({
    path: `/tool/${t.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  }));

  const seen = new Set<string>();
  const all = [
    ...staticRoutes,
    ...countryRoutes,
    ...toolCategoryRoutes,
    ...categoryRoutes,
    ...toolRoutes,
  ].filter((r) => {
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
Disallow: /saved

Sitemap: ${BASE_URL}/sitemap.xml
`;
}
