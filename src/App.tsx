import { useEffect, useState } from 'react';
import {
  getArticleBySlug,
  getCategoryBySlug,
  getCountryBySlug,
  getExamBySlug,
  getToolBySlug,
} from './data';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CountriesPage, CountryDetailPage } from './pages/CountryPages';
import { CategoriesPage, CategoryDetailPage, ExamDetailPage } from './pages/ExamAndCategoryPages';
import { ToolDetailPage, ToolsPage } from './pages/ToolPages';
import { SearchPage } from './pages/SearchPage';
import {
  AboutPage,
  ArticleDetailPage,
  ArticlesPage,
  CareerGuidesPage,
  ContactPage,
  GovernmentExamsPage,
  PrivateJobsPage,
} from './pages/DirectoryPages';
import { applyPageSeo } from './utils/seo';

const THEME_KEY = 'rajjobbox_theme_v1';
const BOOKMARKS_KEY = 'rajjobbox_tool_bookmarks_v1';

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
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname || '/';
  const params = new URLSearchParams(searchStr);

  // Per-page dynamic SEO & JSON-LD
  useEffect(() => {
    if (cleanPath === '/') {
      applyPageSeo({
        title: 'RajJobBox – Explore Jobs, Exams & Career Opportunities Worldwide',
        description:
          'Explore international government and competitive examinations, country-wise recruitment guides, and 18 free career tools on RajJobBox.',
        path: '/',
      });
    } else if (cleanPath === '/countries') {
      applyPageSeo({
        title: 'Countries – International Exam & Job Portals | RajJobBox',
        description: 'Browse 10 launch countries with localized examination categories, official recruitment portals, and career calculators.',
        path: '/countries',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Countries', path: '/countries' }],
      });
    } else if (cleanPath.startsWith('/country/')) {
      const slug = cleanPath.replace('/country/', '');
      const country = getCountryBySlug(slug);
      applyPageSeo({
        title: country?.seoTitle || 'Country Overview | RajJobBox',
        description: country?.metaDescription || 'Country examination and career portal on RajJobBox.',
        path: cleanPath,
        faqs: country?.faqs,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
          { name: country?.name || slug, path: cleanPath },
        ],
      });
    } else if (cleanPath === '/categories') {
      applyPageSeo({
        title: 'Exam & Job Categories Worldwide | RajJobBox',
        description: 'Browse international examination categories across civil services, public recruitment, healthcare, and private careers.',
        path: '/categories',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }],
      });
    } else if (cleanPath.startsWith('/category/')) {
      const slug = cleanPath.replace('/category/', '');
      const cat = getCategoryBySlug(slug);
      applyPageSeo({
        title: cat ? `${cat.name} – International Exams & Jobs | RajJobBox` : 'Category | RajJobBox',
        description: cat?.shortDescription || 'Examination category on RajJobBox.',
        path: cleanPath,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: cat?.name || slug, path: cleanPath },
        ],
      });
    } else if (cleanPath.startsWith('/exam/')) {
      const slug = cleanPath.replace('/exam/', '');
      const exam = getExamBySlug(slug);
      applyPageSeo({
        title: exam?.seoTitle || 'Examination Details | RajJobBox',
        description: exam?.metaDescription || 'Official examination specification on RajJobBox.',
        path: cleanPath,
        faqs: exam?.faqs,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: exam?.title || slug, path: cleanPath },
        ],
      });
    } else if (cleanPath === '/tools') {
      applyPageSeo({
        title: '18 Free Examination & Career Tools | RajJobBox',
        description: 'Free browser-based calculators for age limits, negative marking, CGPA conversion, study schedules, salary, and job tracking.',
        path: '/tools',
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }],
      });
    } else if (cleanPath.startsWith('/tool/')) {
      const slug = cleanPath.replace('/tool/', '');
      const tool = getToolBySlug(slug);
      applyPageSeo({
        title: tool?.seoTitle || 'Career Tool | RajJobBox',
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
        title: 'Global Search – Exams, Countries & Tools | RajJobBox',
        description: 'Search and filter international examinations, countries, categories, and career tools on RajJobBox.',
        path: '/search',
      });
    } else if (cleanPath === '/government-exams') {
      applyPageSeo({
        title: 'Government & Civil Service Examinations | RajJobBox',
        description: 'Explore verified government recruitment and civil service examinations worldwide on RajJobBox.',
        path: '/government-exams',
      });
    } else if (cleanPath === '/private-jobs') {
      applyPageSeo({
        title: 'Private Sector Recruitment & Career Tools | RajJobBox',
        description: 'Salary calculators, resume checklists, and job tracking tools for private-sector careers worldwide.',
        path: '/private-jobs',
      });
    } else if (cleanPath === '/articles') {
      applyPageSeo({
        title: 'Career & Examination Articles | RajJobBox',
        description: 'Editorial briefings and international examination preparation articles on RajJobBox.',
        path: '/articles',
      });
    } else if (cleanPath.startsWith('/article/')) {
      const slug = cleanPath.replace('/article/', '');
      const art = getArticleBySlug(slug);
      applyPageSeo({
        title: art?.seoTitle || 'Article | RajJobBox',
        description: art?.metaDescription || 'RajJobBox article.',
        path: cleanPath,
        faqs: art?.faqs,
      });
    } else if (cleanPath === '/career-guides') {
      applyPageSeo({
        title: 'Career & Preparation Guides | RajJobBox',
        description: 'Step-by-step international exam and job preparation workflow on RajJobBox.',
        path: '/career-guides',
      });
    } else if (cleanPath === '/about') {
      applyPageSeo({
        title: 'About RajJobBox – RajToolBox Network | Raj Singh Sengar',
        description: 'Learn about RajJobBox, founded by Raj Singh Sengar as part of the RajToolBox Network.',
        path: '/about',
      });
    } else if (cleanPath === '/contact') {
      applyPageSeo({
        title: 'Contact Us | RajJobBox',
        description: 'Contact RajJobBox for official examination link updates, country requests, or tool feedback.',
        path: '/contact',
      });
    }
  }, [cleanPath]);

  let content = (
    <HomePage
      onNavigate={navigate}
      bookmarks={bookmarks}
      onToggleBookmark={toggleBookmark}
    />
  );

  if (cleanPath === '/countries') {
    content = <CountriesPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/country/')) {
    content = (
      <CountryDetailPage
        slug={cleanPath.replace('/country/', '')}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/categories') {
    content = <CategoriesPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/category/')) {
    content = <CategoryDetailPage slug={cleanPath.replace('/category/', '')} onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/exam/')) {
    content = (
      <ExamDetailPage
        slug={cleanPath.replace('/exam/', '')}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/tools') {
    content = (
      <ToolsPage
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath.startsWith('/tool/')) {
    content = (
      <ToolDetailPage
        slug={cleanPath.replace('/tool/', '')}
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
        initialType={params.get('type') || 'All'}
        onNavigate={navigate}
      />
    );
  } else if (cleanPath === '/government-exams') {
    content = <GovernmentExamsPage onNavigate={navigate} />;
  } else if (cleanPath === '/private-jobs') {
    content = (
      <PrivateJobsPage
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/articles') {
    content = <ArticlesPage onNavigate={navigate} />;
  } else if (cleanPath.startsWith('/article/')) {
    content = (
      <ArticleDetailPage
        slug={cleanPath.replace('/article/', '')}
        onNavigate={navigate}
        bookmarks={bookmarks}
        onToggleBookmark={toggleBookmark}
      />
    );
  } else if (cleanPath === '/career-guides') {
    content = <CareerGuidesPage onNavigate={navigate} />;
  } else if (cleanPath === '/about') {
    content = <AboutPage onNavigate={navigate} />;
  } else if (cleanPath === '/contact') {
    content = <ContactPage onNavigate={navigate} />;
  }

  return (
    <Layout
      currentPath={cleanPath}
      onNavigate={navigate}
      isDark={isDark}
      onToggleTheme={() => setIsDark((d) => !d)}
    >
      {content}
    </Layout>
  );
}
