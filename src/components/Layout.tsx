import React, { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  Mail,
  Menu,
  Moon,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { getPublishedCategories, getPublishedCountries, getPublishedTools } from '../data';

export function BrandLogo({ darkHeader = false }: { darkHeader?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#243B75] to-[#06B6D4] flex items-center justify-center shadow-sm border border-white/15">
        <Briefcase className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight">
        <span className={darkHeader ? 'text-white' : 'text-[#101B3D] dark:text-white'}>Raj</span>
        <span className="text-[#06B6D4]">JobBox</span>
      </span>
    </span>
  );
}

export function Layout({
  currentPath,
  onNavigate,
  isDark,
  onToggleTheme,
  children,
}: {
  currentPath: string;
  onNavigate: (path: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const countries = getPublishedCountries();
  const categories = getPublishedCategories();
  const popularTools = getPublishedTools().filter((t) => t.popular).slice(0, 6);

  const go = (path: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(path);
  };

  const navLinkCls = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      active
        ? 'text-[#06B6D4]'
        : 'text-slate-200 hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FF] dark:bg-[#0B1020] text-[#172554] dark:text-slate-100">
      {/* Midnight Navy Master Header */}
      <header className="sticky top-0 z-50 bg-[#101B3D] border-b border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Zone */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded-lg"
          >
            <BrandLogo darkHeader />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); go('/'); }}
              className={navLinkCls(currentPath === '/')}
            >
              Home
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
                <div className="absolute left-0 top-full w-64 rounded-2xl bg-white dark:bg-[#101B3D] border border-[#DCE4F2] dark:border-slate-700 shadow-xl p-2 grid grid-cols-1 gap-0.5 z-50">
                  <a
                    href="/countries"
                    onClick={(e) => { e.preventDefault(); go('/countries'); }}
                    className="px-3 py-2 rounded-xl text-xs font-bold text-[#243B75] dark:text-[#06B6D4] hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    All 10 Launch Countries →
                  </a>
                  {countries.map((c) => (
                    <a
                      key={c.slug}
                      href={`/country/${c.slug}`}
                      onClick={(e) => { e.preventDefault(); go(`/country/${c.slug}`); }}
                      className="px-3 py-1.5 rounded-xl text-sm text-[#172554] dark:text-slate-200 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                    >
                      {c.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Exams & Jobs Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('exams')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => go('/government-exams')}
                className={`${navLinkCls(
                  currentPath.startsWith('/government-exams') ||
                    currentPath.startsWith('/private-jobs') ||
                    currentPath.startsWith('/category') ||
                    currentPath.startsWith('/exam')
                )} inline-flex items-center gap-1 py-2 cursor-pointer`}
              >
                <span>Exams &amp; Jobs</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>
              {openDropdown === 'exams' && (
                <div className="absolute left-0 top-full w-64 rounded-2xl bg-white dark:bg-[#101B3D] border border-[#DCE4F2] dark:border-slate-700 shadow-xl p-2 space-y-0.5 z-50">
                  <a
                    href="/government-exams"
                    onClick={(e) => { e.preventDefault(); go('/government-exams'); }}
                    className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#172554] dark:text-slate-100 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    Government Exams
                  </a>
                  <a
                    href="/private-jobs"
                    onClick={(e) => { e.preventDefault(); go('/private-jobs'); }}
                    className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#172554] dark:text-slate-100 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    Private Jobs
                  </a>
                  <a
                    href="/categories"
                    onClick={(e) => { e.preventDefault(); go('/categories'); }}
                    className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    All Exam Categories →
                  </a>
                </div>
              )}
            </div>

            <a
              href="/tools"
              onClick={(e) => { e.preventDefault(); go('/tools'); }}
              className={navLinkCls(currentPath.startsWith('/tool'))}
            >
              Tools
            </a>

            {/* Guides & Info Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('guides')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => go('/career-guides')}
                className={`${navLinkCls(
                  currentPath.startsWith('/articles') ||
                    currentPath.startsWith('/career-guides') ||
                    currentPath.startsWith('/about') ||
                    currentPath.startsWith('/contact')
                )} inline-flex items-center gap-1 py-2 cursor-pointer`}
              >
                <span>Resources</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>
              {openDropdown === 'guides' && (
                <div className="absolute right-0 top-full w-52 rounded-2xl bg-white dark:bg-[#101B3D] border border-[#DCE4F2] dark:border-slate-700 shadow-xl p-2 space-y-0.5 z-50">
                  <a
                    href="/articles"
                    onClick={(e) => { e.preventDefault(); go('/articles'); }}
                    className="block px-3 py-2 rounded-xl text-sm text-[#172554] dark:text-slate-100 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    Articles
                  </a>
                  <a
                    href="/career-guides"
                    onClick={(e) => { e.preventDefault(); go('/career-guides'); }}
                    className="block px-3 py-2 rounded-xl text-sm text-[#172554] dark:text-slate-100 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    Career Guides
                  </a>
                  <a
                    href="/about"
                    onClick={(e) => { e.preventDefault(); go('/about'); }}
                    className="block px-3 py-2 rounded-xl text-sm text-[#172554] dark:text-slate-100 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    About Us
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => { e.preventDefault(); go('/contact'); }}
                    className="block px-3 py-2 rounded-xl text-sm text-[#172554] dark:text-slate-100 hover:bg-[#F4F7FF] dark:hover:bg-slate-800"
                  >
                    Contact Us
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Controls (RajToolBox 3-button cluster) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => go('/search')}
              aria-label="Global Search"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-[#06B6D4] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-[#EAB308] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#101B3D] px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {[
              { label: 'Home', path: '/' },
              { label: 'Countries (10)', path: '/countries' },
              { label: 'Government Exams', path: '/government-exams' },
              { label: 'Private Jobs', path: '/private-jobs' },
              { label: 'Exam Categories', path: '/categories' },
              { label: 'Tools (18 Free)', path: '/tools' },
              { label: 'Articles', path: '/articles' },
              { label: 'Career Guides', path: '/career-guides' },
              { label: 'About Us', path: '/about' },
              { label: 'Contact Us', path: '/contact' },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.path);
                }}
                className={`block px-3 py-2.5 rounded-xl text-sm font-medium ${
                  currentPath === item.path ? 'bg-[#243B75] text-[#06B6D4]' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* RajToolBox Master Footer */}
      <footer className="bg-white dark:bg-[#101B3D] border-t border-[#DCE4F2] dark:border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand & Founder Column */}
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
              <p className="mt-3 text-sm font-medium text-[#172554] dark:text-slate-200">
                &ldquo;Explore Opportunities. Prepare. Succeed.&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                A RajToolBox Network Website dedicated to international government examinations, career guidance, and 18 free browser-based preparation tools.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href="mailto:rajdailytools@gmail.com"
                  className="flex items-center gap-2 text-[#243B75] dark:text-[#06B6D4] hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>rajdailytools@gmail.com</span>
                </a>
                <div className="flex items-center gap-2 text-[#64748B] dark:text-slate-300">
                  <Shield className="w-4 h-4 text-[#EAB308] shrink-0" />
                  <span>Founded by Raj Singh Sengar</span>
                </div>
              </div>
            </div>

            {/* Launch Countries */}
            <div>
              <h3 className="text-xs font-bold tracking-wider uppercase text-[#243B75] dark:text-[#06B6D4]">
                Countries
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B] dark:text-slate-300">
                {countries.slice(0, 6).map((c) => (
                  <li key={c.slug}>
                    <a
                      href={`/country/${c.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/country/${c.slug}`);
                      }}
                      className="hover:text-[#101B3D] dark:hover:text-white transition-colors"
                    >
                      {c.name}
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
                    className="font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                  >
                    View All Countries →
                  </a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-xs font-bold tracking-wider uppercase text-[#243B75] dark:text-[#06B6D4]">
                Exam Categories
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B] dark:text-slate-300">
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat.slug}>
                    <a
                      href={`/category/${cat.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/category/${cat.slug}`);
                      }}
                      className="hover:text-[#101B3D] dark:hover:text-white transition-colors"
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
                    className="font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                  >
                    View All Categories →
                  </a>
                </li>
              </ul>
            </div>

            {/* Popular Tools & Company */}
            <div>
              <h3 className="text-xs font-bold tracking-wider uppercase text-[#243B75] dark:text-[#06B6D4]">
                Popular Tools
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B] dark:text-slate-300">
                {popularTools.map((t) => (
                  <li key={t.slug}>
                    <a
                      href={`/tool/${t.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`/tool/${t.slug}`);
                      }}
                      className="hover:text-[#101B3D] dark:hover:text-white transition-colors"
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
                    className="font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                  >
                    All 18 Career Tools →
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#DCE4F2] dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] dark:text-slate-400">
            <p>
              © {new Date().getFullYear()} RajJobBox · A RajToolBox Network Website · Founded by Raj Singh Sengar.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="/about" onClick={(e) => { e.preventDefault(); go('/about'); }} className="hover:text-[#101B3D] dark:hover:text-white">About Us</a>
              <a href="/contact" onClick={(e) => { e.preventDefault(); go('/contact'); }} className="hover:text-[#101B3D] dark:hover:text-white">Contact Us</a>
              <a href="/articles" onClick={(e) => { e.preventDefault(); go('/articles'); }} className="hover:text-[#101B3D] dark:hover:text-white">Articles</a>
              <a href="/sitemap.xml" className="hover:text-[#101B3D] dark:hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
