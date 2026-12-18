import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import {
  getPublishedCategories,
  getPublishedCountries,
  getPublishedTools,
} from '../data';
import { GlobalSearchBar } from '../components/SearchBar';
import { CategoryCard, CountryCard, FaqAccordion, ToolCard } from '../components/SharedUI';

const HOME_FAQS = [
  {
    question: 'What is RajJobBox and how does it relate to RajToolBox?',
    answer:
      'RajJobBox (rajjobbox.online) is an international examination, recruitment, and career tools platform founded by Raj Singh Sengar as part of the RajToolBox Network.',
  },
  {
    question: 'Which countries are supported on RajJobBox?',
    answer:
      'RajJobBox supports 10 countries on the homepage: India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan—each with country-specific tool collections and default currencies or grading scales.',
  },
  {
    question: 'How does the Remember My Country option work?',
    answer:
      'When you choose a preferred country, RajJobBox saves your choice locally in your browser so search filters and currency/grading defaults pre-select your country. You can switch countries or reset to All Countries anytime.',
  },
  {
    question: 'Are all 18 examination and career tools free to use?',
    answer:
      'Yes. All 18 calculators, converters, study planners, and application trackers execute locally in your browser with zero login requirements or fees.',
  },
];

export function HomePage({
  preferredCountry = '',
  onChangePreferredCountry,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  preferredCountry?: string;
  onChangePreferredCountry: (slug: string) => void;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const countries = getPublishedCountries();
  const categories = getPublishedCategories();
  const tools = getPublishedTools();
  const popularTools = tools.filter((t) => t.popular).slice(0, 6);

  return (
    <div>
      {/* 1. Master Hero Section */}
      <section className="bg-white dark:bg-[#101B3D]/50 border-b border-[#DCE4F2] dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14 text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#243B75] dark:text-[#06B6D4]">
            RajToolBox Network · Explore Opportunities. Prepare. Succeed.
          </p>

          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-[#101B3D] dark:text-white leading-[1.12] max-w-4xl mx-auto"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.35rem)', textWrap: 'balance' }}
          >
            International Job, Exam &amp;{' '}
            <span className="text-[#243B75] dark:text-[#06B6D4]">Career Tools Platform</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#64748B] dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Explore country-adapted calculators for exam eligibility, age limits, negative marking, CGPA conversion, study timetables, salaries, and application tracking across 10 countries.
          </p>

          {/* Prominent Global Search Bar */}
          <div className="mt-8">
            <GlobalSearchBar
              preferredCountry={preferredCountry}
              onNavigate={onNavigate}
            />
          </div>

          {/* Primary + Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:hover:bg-cyan-500 text-white dark:text-[#0B1020] px-6 py-3 text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Tools ({tools.length})</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(preferredCountry ? `/search?country=${encodeURIComponent(preferredCountry)}` : '/search');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] hover:bg-[#F4F7FF] dark:hover:bg-slate-800 text-[#101B3D] dark:text-white px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#243B75] dark:text-[#06B6D4]" />
              <span>Filter &amp; Search Tools</span>
            </a>
          </div>

          {/* 4-Item Trust Strip */}
          <div className="mt-10 pt-7 border-t border-[#DCE4F2] dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-sm font-medium text-[#172554] dark:text-slate-200">
            <div className="inline-flex items-center justify-center gap-2">
              <Globe2 className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
              <span>{countries.length} Launch Countries</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-[#EAB308] shrink-0" aria-hidden="true" />
              <span>{tools.length} Working Tools</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
              <span>Country-Adapted Defaults</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Layers className="w-4 h-4 text-[#243B75] dark:text-cyan-300 shrink-0" aria-hidden="true" />
              <span>{categories.length} Tool Categories</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 py-12">
        {/* 2. International Country Selection System (Directly on Homepage) */}
        <section id="countries">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                Explore Job &amp; Exam Tools by Country
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                Select your country to discover relevant examination, recruitment and career tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="home-remember-country"
                  className="text-xs font-semibold text-[#64748B] dark:text-slate-400"
                >
                  Remember My Country:
                </label>
                <select
                  id="home-remember-country"
                  value={preferredCountry}
                  onChange={(e) => onChangePreferredCountry(e.target.value)}
                  className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] px-3 py-2 text-xs sm:text-sm font-medium text-[#172554] dark:text-slate-100"
                >
                  <option value="">All Countries</option>
                  {countries.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.displayName || c.name}
                    </option>
                  ))}
                </select>
              </div>
              <a
                href="/countries"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/countries');
                }}
                className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
              >
                All {countries.length} Country Hubs →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {countries.map((country) => (
              <CountryCard
                key={country.id}
                country={country}
                isSelected={preferredCountry === country.slug}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>

        {/* 3. Popular Examination & Career Tools */}
        <section id="popular-tools">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                Popular Examination &amp; Career Tools
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                Fast, accurate, client-side calculators for age limits, negative marking, study schedules, CGPA, and salaries.
              </p>
            </div>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools');
              }}
              className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
            >
              Explore All 18 Tools →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                countrySlug={preferredCountry || undefined}
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 4. Browse Tools by Category */}
        <section id="categories">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                Browse Tools by Exam &amp; Career Category
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                Explore tools organized across civil services, public-sector hiring, healthcare, banking, university exams, and private careers.
              </p>
            </div>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/categories');
              }}
              className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
            >
              All {categories.length} Categories →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.slice(0, 9).map((cat) => {
              const count = countries.filter((c) => c.categorySlugs.includes(cat.slug)).length;
              return (
                <CategoryCard
                  key={cat.id}
                  category={cat}
                  itemCountLabel={`${count} Countries`}
                  onNavigate={onNavigate}
                />
              );
            })}
          </div>
        </section>

        {/* 5. Why Choose RajJobBox? (RajToolBox 3-Card Trust Stack) */}
        <section id="why-rajjobbox">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
              Why Choose RajJobBox?
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              Built with the RajToolBox Network commitment to accuracy, browser privacy, and fast international access.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-[#16A34A] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#101B3D] dark:text-white">
                Zero Guesswork &amp; Official Portal Links
              </h3>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Every calculator lets you enter exact official rules from your notification alongside direct links to official national job gateways.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
              <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-[#EAB308] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#101B3D] dark:text-white">
                Zero Delays &amp; Client-Side Privacy
              </h3>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                All 18 calculators, study planners, and job trackers execute locally in your browser with instant results and local storage privacy.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-[#06B6D4] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#101B3D] dark:text-white">
                Country-Adapted &amp; 100% Free
              </h3>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Switch between 10 countries to pre-configure local currencies, GPA/CGPA scales, and relevant tools—free forever with no paywalls.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section id="faq">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={HOME_FAQS} />
        </section>

        {/* 7. Related Tools CTA Strip */}
        <section className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
              Ready to plan your next exam or career move?
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              Combine our Job Application Tracker, Exam Age Limit Calculator, and Country Tool Hubs in one workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/tool/job-application-tracker"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(
                  preferredCountry
                    ? `/tool/job-application-tracker?country=${encodeURIComponent(preferredCountry)}`
                    : '/tool/job-application-tracker'
                );
              }}
              className="rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Open Job Tracker
            </a>
            <a
              href="/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(
                  preferredCountry
                    ? `/search?country=${encodeURIComponent(preferredCountry)}`
                    : '/search'
                );
              }}
              className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#172554] dark:text-white hover:bg-[#F4F7FF] dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Advanced Tool Search
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
