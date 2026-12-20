import React, { useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  Globe2,
  GraduationCap,
  Heart,
  Home,
  LayoutGrid,
  Mail,
  Menu,
  Moon,
  Search,
  Shield,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import {
  getPublishedCountries,
  getPublishedToolCategories,
  getPublishedTools,
} from '../data';
import { CountryFlag } from './CountryFlag';

export function BrandLogo({ darkHeader = false }: { darkHeader?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#60A5FA] via-[#8B35F5] to-[#2836C9] flex items-center justify-center shadow-[0_4px_14px_rgba(139,53,245,0.55)] border border-white/30 relative overflow-hidden">
        <span className="pointer-events-none absolute inset-0 rjb-specular" />
        <GraduationCap className="w-5 h-5 text-white relative z-10 drop-shadow-xs" aria-hidden="true" />
      </span>
      <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight">
        <span className={darkHeader ? 'text-white' : 'text-[#10133F] dark:text-white'}>Raj</span>
        <span className="text-[#8B35F5] dark:text-[#B14CFF]">Job</span>
        <span className="text-[#20D9F2]">Box</span>
      </span>
    </span>
  );
}

export function Layout({
  currentPath,
  preferredCountry = '',
  onChangePreferredCountry,
  bookmarkCount = 0,
  onNavigate,
  isDark,
  onToggleTheme,
  children,
}: {
  currentPath: string;
  preferredCountry?: string;
  onChangePreferredCountry?: (slug: string) => void;
  bookmarkCount?: number;
  onNavigate: (path: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const countries = getPublishedCountries();
  const toolCategories = getPublishedToolCategories();
  const popularTools = getPublishedTools().filter((t) => t.popular).slice(0, 6);

  const go = (path: string) => {
    setDrawerOpen(false);
    setOpenDropdown(null);
    onNavigate(path);
  };

  const navLinkCls = (active: boolean) =>
    `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
      active ? 'text-[#20D9F2]' : 'text-slate-200 hover:text-white'
    }`;

  const mobileTabs = [
    { label: 'Home', path: '/', icon: Home, active: currentPath === '/' },
    { label: 'Tools', path: '/tools', icon: Wrench, active: currentPath.startsWith('/tool') },
    {
      label: 'Categories',
      path: '/categories',
      icon: LayoutGrid,
      active: currentPath.startsWith('/categor'),
    },
    {
      label: 'Countries',
      path: '/countries',
      icon: Globe2,
      active: currentPath.startsWith('/countr'),
    },
    { label: 'Saved', path: '/saved', icon: Bookmark, active: currentPath === '/saved' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EEFF] dark:bg-[#090D29] text-[#10133F] dark:text-slate-100">
      {/* Premium Deep Navy Master Header */}
      <header className="sticky top-0 z-50 bg-[#10133F]/95 backdrop-blur-md border-b border-white/12 shadow-[0_6px_28px_-8px_rgba(139,53,245,0.45)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-15 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger + Brand */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Open navigation menu"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
              className="focus-visible:outline-2 focus-visible:outline-[#20D9F2] rounded-lg"
            >
              <BrandLogo darkHeader />
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
              className={navLinkCls(currentPath === '/')}
            >
              Home
            </a>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                go('/tools');
              }}
              className={navLinkCls(currentPath.startsWith('/tool'))}
            >
              Tools
            </a>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                go('/categories');
              }}
              className={navLinkCls(currentPath.startsWith('/categor'))}
            >
              Categories
            </a>

            {/* Countries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('countries')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => go('/countries')}
                className={`${navLinkCls(currentPath.startsWith('/countr'))} inline-flex items-center gap-1 py-2 cursor-pointer`}
              >
                <span>Countries</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>
              {openDropdown === 'countries' && (
                <div className="absolute left-0 top-full w-64 rounded-2xl bg-white dark:bg-[#13184A] border border-[#D9D6FE] dark:border-white/15 shadow-2xl p-2 grid grid-cols-1 gap-0.5 z-50">
                  <a
                    href="/countries"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/countries');
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-bold text-[#8B35F5] dark:text-[#20D9F2] hover:bg-[#F0EEFF] dark:hover:bg-white/10"
                  >
                    All 10 Countries →
                  </a>
                  {countries.map((c) => (
                    <a
                      key={c.slug}
                      href={`/country/${c.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/country/${c.slug}`);
                      }}
                      className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-sm hover:bg-[#F0EEFF] dark:hover:bg-white/10 ${
                        preferredCountry === c.slug
                          ? 'font-bold text-[#8B35F5] dark:text-[#20D9F2]'
                          : 'text-[#10133F] dark:text-slate-100'
                      }`}
                    >
                      <CountryFlag code={c.code} className="w-5 h-3.5" />
                      <span>{c.displayName || c.name}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/saved"
              onClick={(e) => {
                e.preventDefault();
                go('/saved');
              }}
              className={navLinkCls(currentPath === '/saved')}
            >
              Saved{bookmarkCount > 0 ? ` (${bookmarkCount})` : ''}
            </a>
          </nav>

          {/* Right Action Controls: Search, Favourite/Saved, Light/Dark Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                go(
                  preferredCountry
                    ? `/search?country=${encodeURIComponent(preferredCountry)}`
                    : '/search'
                )
              }
              aria-label="Global Search"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => go('/saved')}
              aria-label="Saved tools"
              className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                currentPath === '/saved'
                  ? 'bg-[#8B35F5]/80 border-[#B14CFF] text-white'
                  : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
              }`}
            >
              <Heart className="w-4 h-4" fill={bookmarkCount > 0 ? 'currentColor' : 'none'} />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFC928] text-[#10133F] text-[10px] font-extrabold flex items-center justify-center font-mono-num">
                  {bookmarkCount > 9 ? '9+' : bookmarkCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-[#FFC928] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Slide-Down Navigation Drawer (Mobile + Desktop Hamburger) */}
        {drawerOpen && (
          <div className="border-t border-white/12 bg-[#10133F] shadow-2xl px-4 py-5 max-h-[82vh] overflow-y-auto">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#20D9F2] mb-2">
                  Navigate
                </p>
                {[
                  { label: 'Home', path: '/' },
                  { label: 'All 18 Free Exam Tools', path: '/tools' },
                  { label: 'All 15 Exam Tool Categories', path: '/categories' },
                  { label: 'Explore 10 Countries', path: '/countries' },
                  { label: `Saved Tools${bookmarkCount > 0 ? ` (${bookmarkCount})` : ''}`, path: '/saved' },
                  { label: 'Advanced Tool Search', path: '/search' },
                  { label: 'About RajJobBox', path: '/about' },
                  { label: 'Contact Us', path: '/contact' },
                ].map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.path);
                    }}
                    className={`block px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      currentPath === item.path
                        ? 'bg-gradient-to-r from-[#8B35F5] to-[#4169FF] text-white'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div>
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#FFC928] mb-2">
                  Country Selector
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {countries.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => {
                        onChangePreferredCountry?.(c.slug);
                        go(`/country/${c.slug}`);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer ${
                        preferredCountry === c.slug
                          ? 'bg-[#4169FF] text-white'
                          : 'bg-white/5 text-slate-200 hover:bg-white/15'
                      }`}
                    >
                      <CountryFlag code={c.code} className="w-5 h-3.5 shrink-0" />
                      <span className="truncate">{c.displayName || c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#B14CFF] mb-2">
                  Top Categories
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {toolCategories.slice(0, 7).map((tc) => (
                    <a
                      key={tc.slug}
                      href={`/category/${tc.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/category/${tc.slug}`);
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors"
                    >
                      {tc.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content (extra bottom padding on mobile for fixed bottom nav) */}
      <main className="flex-1 pb-24 lg:pb-0">{children}</main>

      {/* Premium Master Footer */}
      <footer className="bg-white dark:bg-[#0D1238] border-t border-[#D9D6FE] dark:border-white/10 mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  go('/');
                }}
              >
                <BrandLogo />
              </a>
              <p className="mt-3 text-sm font-bold text-[#10133F] dark:text-slate-100">
                &ldquo;Explore Opportunities. Prepare. Succeed.&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#5B6488] dark:text-slate-400 leading-relaxed">
                A RajToolBox Network platform dedicated to international exam calculators, career utilities, and country-adapted preparation tools.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href="mailto:rajdailytools@gmail.com"
                  className="flex items-center gap-2 text-[#2836C9] dark:text-[#20D9F2] font-medium hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>rajdailytools@gmail.com</span>
                </a>
                <div className="flex items-center gap-2 text-[#5B6488] dark:text-slate-300">
                  <Shield className="w-4 h-4 text-[#FFC928] shrink-0" />
                  <span>Founded by Raj Singh Sengar</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#8B35F5] dark:text-[#20D9F2]">
                Countries
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5B6488] dark:text-slate-300">
                {countries.slice(0, 6).map((c) => (
                  <li key={c.slug}>
                    <a
                      href={`/country/${c.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/country/${c.slug}`);
                      }}
                      className="hover:text-[#10133F] dark:hover:text-white transition-colors"
                    >
                      {c.displayName || c.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/countries"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/countries');
                    }}
                    className="font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline"
                  >
                    View All 10 Countries →
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#8B35F5] dark:text-[#20D9F2]">
                Exam Tool Categories
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5B6488] dark:text-slate-300">
                {toolCategories.slice(0, 6).map((cat) => (
                  <li key={cat.slug}>
                    <a
                      href={`/category/${cat.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/category/${cat.slug}`);
                      }}
                      className="hover:text-[#10133F] dark:hover:text-white transition-colors"
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/categories"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/categories');
                    }}
                    className="font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline"
                  >
                    View All 15 Categories →
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#8B35F5] dark:text-[#20D9F2]">
                Popular Tools
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5B6488] dark:text-slate-300">
                {popularTools.map((t) => (
                  <li key={t.slug}>
                    <a
                      href={`/tool/${t.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/tool/${t.slug}`);
                      }}
                      className="hover:text-[#10133F] dark:hover:text-white transition-colors"
                    >
                      {t.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/tools"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/tools');
                    }}
                    className="font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline"
                  >
                    All 18 Career Tools →
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#D9D6FE] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B6488] dark:text-slate-400">
            <p>
              © {new Date().getFullYear()} RajJobBox · A RajToolBox Network Website · Founded by Raj Singh Sengar.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  go('/about');
                }}
                className="hover:text-[#10133F] dark:hover:text-white"
              >
                About Us
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  go('/contact');
                }}
                className="hover:text-[#10133F] dark:hover:text-white"
              >
                Contact Us
              </a>
              <a
                href="/search"
                onClick={(e) => {
                  e.preventDefault();
                  go('/search');
                }}
                className="hover:text-[#10133F] dark:hover:text-white"
              >
                Tool Search
              </a>
              <a href="/sitemap.xml" className="hover:text-[#10133F] dark:hover:text-white">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Mobile Bottom Navigation Bar (5 Tabs) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#10133F]/95 backdrop-blur-lg border-t border-[#D9D6FE] dark:border-white/15 shadow-[0_-8px_30px_-8px_rgba(16,19,63,0.22)] px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto items-center">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <a
                key={tab.path}
                href={tab.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(tab.path);
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl transition-all ${
                  tab.active
                    ? 'bg-gradient-to-br from-[#B14CFF] via-[#8B35F5] to-[#6D28D9] text-white shadow-[0_8px_20px_-4px_rgba(139,53,245,0.65)]'
                    : 'text-[#10133F]/75 dark:text-slate-300 hover:bg-[#F0EEFF] dark:hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-bold leading-none mt-0.5">{tab.label}</span>
                {tab.path === '/saved' && bookmarkCount > 0 && !tab.active && (
                  <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-[#8B35F5]" />
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
