import { CATEGORIES } from './categories.ts';
import { COUNTRIES } from './countries.ts';
import { TOOL_CATEGORIES } from './toolCategories.ts';
import { TOOLS } from './tools.ts';

export const getPublishedCountries = () => COUNTRIES.filter((c) => c.status === 'published');
export const getPublishedCategories = () => CATEGORIES.filter((c) => c.status === 'published');
export const getPublishedToolCategories = () => TOOL_CATEGORIES.filter((tc) => tc.status === 'published');
export const getPublishedTools = () => TOOLS.filter((t) => t.status === 'published');

export const getCountryBySlug = (slug: string) =>
  getPublishedCountries().find((c) => c.slug === slug || c.aliases?.includes(slug));

export const getCategoryBySlug = (slug: string) =>
  getPublishedCategories().find((c) => c.slug === slug);

export const getToolCategoryBySlug = (slug: string) =>
  getPublishedToolCategories().find((tc) => tc.slug === slug);

export const getToolBySlug = (slug: string) =>
  getPublishedTools().find((t) => t.slug === slug);

export const getToolsForToolCategory = (slug: string) => {
  const tc = getToolCategoryBySlug(slug);
  if (!tc) return [];
  const published = getPublishedTools();
  return tc.toolSlugs
    .map((ts) => published.find((t) => t.slug === ts))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
};

export const getCategoriesForCountry = (countrySlug: string) => {
  const country = getCountryBySlug(countrySlug);
  if (!country) return [];
  const published = getPublishedCategories();
  return country.categorySlugs
    .map((slug) => published.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
};

export const getCountriesForCategory = (categorySlug: string) =>
  getPublishedCountries().filter((c) => c.categorySlugs.includes(categorySlug));

export const getToolsForCountry = (countrySlug: string) => {
  const published = getPublishedTools();
  const country = getCountryBySlug(countrySlug);
  if (!country) return [];

  const relevant = published.filter(
    (t) =>
      t.countryRelevantSlugs === 'all' ||
      t.countryRelevantSlugs.includes(country.slug)
  );

  // Order recommended tools first, then remaining relevant tools
  const recSet = new Set(country.recommendedToolSlugs);
  const prioritized = country.recommendedToolSlugs
    .map((slug) => relevant.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const others = relevant.filter((t) => !recSet.has(t.slug));

  return [...prioritized, ...others];
};
