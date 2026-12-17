import { ARTICLES } from './articles';
import { CATEGORIES } from './categories';
import { COUNTRIES } from './countries';
import { EXAMS } from './exams';
import { TOOLS } from './tools';

export const getPublishedCountries = () => COUNTRIES.filter((c) => c.status === 'published');
export const getPublishedCategories = () => CATEGORIES.filter((c) => c.status === 'published');
export const getPublishedExams = () => EXAMS.filter((e) => e.status === 'published');
export const getPublishedTools = () => TOOLS.filter((t) => t.status === 'published');
export const getPublishedArticles = () => ARTICLES.filter((a) => a.status === 'published');

export const getCountryBySlug = (slug: string) =>
  getPublishedCountries().find((c) => c.slug === slug);

export const getCategoryBySlug = (slug: string) =>
  getPublishedCategories().find((c) => c.slug === slug);

export const getExamBySlug = (slug: string) =>
  getPublishedExams().find((e) => e.slug === slug);

export const getToolBySlug = (slug: string) =>
  getPublishedTools().find((t) => t.slug === slug);

export const getArticleBySlug = (slug: string) =>
  getPublishedArticles().find((a) => a.slug === slug);

export const getExamsByCountry = (countrySlug: string) =>
  getPublishedExams().filter((e) => e.countrySlug === countrySlug);

export const getExamsByCategory = (categorySlug: string) =>
  getPublishedExams().filter((e) => e.categorySlug === categorySlug);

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
  if (!country) return published.slice(0, 6);
  const prioritized = country.recommendedToolSlugs
    .map((slug) => published.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const others = published.filter(
    (t) =>
      !country.recommendedToolSlugs.includes(t.slug) &&
      (t.countryRelevantSlugs === 'all' || t.countryRelevantSlugs.includes(countrySlug))
  );
  return [...prioritized, ...others];
};
