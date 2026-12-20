import { useEffect, useState } from 'react';
import {
  getCategoryBySlug,
  getCountryBySlug,
  getToolBySlug,
  getToolCategoryBySlug,
} from './data';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CountriesPage, CountryDetailPage } from './pages/CountryPages';
import { CategoriesPage, CategoryDetailPage } from './pages/ExamAndCategoryPages';
import { ToolDetailPage, ToolsPage } from './pages/ToolPages';
import { SearchPage } from './pages/SearchPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { AboutPage, ContactPage, NotFoundPage } from './pages/DirectoryPages';
import { applyPageSeo } from './utils/seo';

const THEME_KEY = 'rajjobbox_theme_v1';
const BOOKMARKS_KEY = 'rajjobbox_tool_bookmarks_v1';
const PREFERRED_COUNTRY_KEY = 'rajjobbox_preferred_country_v1';

export default function App() {
  const [urlPath, setUrlPath] = useState(() => window.location.pathname + window.location.search);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [preferredCountry, setPreferredCountry] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(PREFERRED_COUNTRY_KEY) || '';
      return saved && getCountryBySlug(saved) ? getCountryBySlug(saved)!.slug : '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  const updatePreferredCountry = (slug: string) => {
    const resolved = slug ? getCountryBySlug(slug)?.slug || '' : '';
    setPreferredCountry(resolved);
    try {
      if (resolved) localStorage.setItem(PREFERRED_COUNTRY_KEY, resolved);
      else localStorage.removeItem(PREFERRED_COUNTRY_KEY);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onPop = () => setUrlPath(window.location.pathname + window.location.search);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (path: string) => {
    if (path === urlPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setUrlPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const [pathname, searchStr = ''] = urlPath.split('?');
  const cleanPath =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname || '/';
  const params = new URLSearchParams(searchStr);

  // Per-page dynamic SEO & JSON-LD
  useEffect(() => {
    if (cleanPath === '/') {
      applyPageSeo({
        title: 'RajJobBox – International Job, Exam & Career Tools Platform',
        description:
          'Explore country-specific job and examination calculators, age limit checkers, CGPA converters, study timetables, and salary tools across 10 countries.',
        path: '/',
      });
    } else if (cleanPath === '/countries') {
      applyPageSeo({
        title: 'Explore Job & Exam Tools by Country | RajJobBox',
        description:
          'Browse 10 countries with localized examination calculators, currency defaults, grading scales, and official recruitment portals.',
        path: '/countries',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Countries', path: '/countries' }],
      });
    } else if (cleanPath.startsWith('/country/')) {
      const rawSlug = cleanPath.replace('/country/', '');
      const country = getCountryBySlug(rawSlug);
      applyPageSeo({
        title: country?.seoTitle || 'Country Not Found | RajJobBox',
        description:
          country?.metaDescription || 'Country examination and career tools hub on RajJobBox.',
        path: country ? `/country/${country.slug}` : cleanPath,
        faqs: country?.faqs,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
          { name: country?.displayName || country?.name || rawSlug, path: country ? `/country/${country.slug}` : cleanPath },
        ],
      });
    } else if (cleanPath === '/categories') {
      applyPageSeo({
        title: 'Examination & Career Tool Categories | RajJobBox',
        description:
          'Browse examination and job tool categories across civil services, public recruitment, university exams, and private careers.',
        path: '/categories',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }],
      });
    } else if (cleanPath.startsWith('/category/')) {
      const slug = cleanPath.replace('/category/', '');
      const toolCat = getToolCategoryBySlug(slug);
      const cat = toolCat || getCategoryBySlug(slug);
      const desc = toolCat ? toolCat.description : (cat && 'shortDescription' in cat ? cat.shortDescription : 'Tool category on RajJobBox.');
      applyPageSeo({
        title: cat ? `${cat.name} Tools | RajJobBox` : 'Category Not Found | RajJobBox',
        description: desc,
        path: cleanPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: cat?.name || slug, path: cleanPath },
        ],
      });
    } else if (cleanPath === '/saved') {
      applyPageSeo({
        title: 'Saved Exam Tools | RajJobBox',
        description: 'View and manage exam and career tools you saved locally in your browser.',
        path: '/saved',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Saved Tools', path: '/saved' }],
      });
    } else if (cleanPath === '/tools') {
      applyPageSeo({
        title: '18 Free Examination & Career Tools | RajJobBox',
        description:
          'Free browser-based calculators for age limits, negative marking, CGPA conversion, study schedules, salary, and job tracking.',
        path: '/tools',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }],
      });
    } else if (cleanPath.startsWith('/tool/')) {
      const slug = cleanPath.replace('/tool/', '');
      const tool = getToolBySlug(slug);
      applyPageSeo({
        title: tool?.seoTitle || 'Tool Not Found | RajJobBox',
        description: tool?.metaDescription || 'Interactive career and exam tool on RajJobBox.',
        path: cleanPath,
        schemaType: 'WebApplication',
        appName: tool?.name,
        faqs: tool?.faqs,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools' },
          { name: tool?.name || slug, path: cleanPath },
        ],
      });
    } else if (cleanPath === '/search') {
      applyPageSeo({
        title: 'Search Job, Exam & Career Tools | RajJobBox',
        description:
          'Search and filter international job and examination calculators by country, category, tool type, and academic level.',
        path: '/search',
      });
    } else if (cleanPath === '/about') {
      applyPageSeo({
        title: 'About RajJobBox – RajToolBox Network | Raj Singh Sengar',
        description:
          'Learn about RajJobBox, founded by Raj Singh Sengar as part of the RajToolBox Network.',
        path: '/about',
      });
    } else if (cleanPath === '/contact') {
      applyPageSeo({
        title: 'Contact Us | RajJobBox',
        description:
          'Contact RajJobBox for tool suggestions, country requests, or calculation feedback.',
        path: '/contact',
      });
    } else {
      applyPageSeo({
        title: 'Page Not Found | RajJobBox',
        description: 'The requested page could not be found on RajJobBox.',
        path: cleanPath,
      });
    }
  }, [cleanPath]);

  let content: React.ReactNode;

  if (cleanPath === '/') {
    content = (
      <HomePage
        preferredCountry={preferredCountry}
        onChangePreferredCountry={updatePreferredCountry}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/countries') {
    content = (
      <CountriesPage
        preferredCountry={preferredCountry}
        onChangePreferredCountry={updatePreferredCountry}
        onNavigate={navigate}
      />
    );
  } else if (cleanPath.startsWith('/country/')) {
    const rawSlug = cleanPath.replace('/country/', '');
    content = (
      <CountryDetailPage
        slug={rawSlug}
        preferredCountry={preferredCountry}
        onChangePreferredCountry={updatePreferredCountry}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/categories') {
    content = <CategoriesPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/category/')) {
    content = (
      <CategoryDetailPage
        slug={cleanPath.replace('/category/', '')}
        preferredCountry={preferredCountry}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
        onNavigate={navigate}
      />
    );
  } else if (cleanPath === '/saved') {
    content = (
      <SavedToolsPage
        bookmarks={bookmarks}
        preferredCountry={preferredCountry}
        onToggleBookmark={toggleBookmark}
        onClearBookmarks={() => setBookmarks([])}
        onNavigate={navigate}
      />
    );
  } else if (cleanPath === '/tools') {
    content = (
      <ToolsPage
        preferredCountry={preferredCountry}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath.startsWith('/tool/')) {
    content = (
      <ToolDetailPage
        slug={cleanPath.replace('/tool/', '')}
        initialCountrySlug={params.get('country') || ''}
        preferredCountry={preferredCountry}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/search') {
    content = (
      <SearchPage
        key={urlPath}
        initialQuery={params.get('q') || ''}
        initialCountry={params.get('country') || ''}
        initialCategory={params.get('category') || ''}
        initialToolCategory={params.get('toolCategory') || ''}
        initialToolType={params.get('type') || 'All Tools'}
        initialQualification={params.get('level') || ''}
        initialSort={params.get('sort') || 'relevant'}
        preferredCountry={preferredCountry}
        onChangePreferredCountry={updatePreferredCountry}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
        onNavigate={navigate}
      />
    );
  } else if (cleanPath === '/about') {
    content = <AboutPage onNavigate={navigate} />;
  } else if (cleanPath === '/contact') {
    content = <ContactPage onNavigate={navigate} />;
  } else {
    content = <NotFoundPage onNavigate={navigate} />;
  }

  return (
    <Layout
      currentPath={cleanPath}
      preferredCountry={preferredCountry}
      onChangePreferredCountry={updatePreferredCountry}
      bookmarkCount={bookmarks.length}
      onNavigate={navigate}
      isDark={isDark}
      onToggleTheme={() => setIsDark((d) => !d)}
    >
      {content}
    </Layout>
  );
}
