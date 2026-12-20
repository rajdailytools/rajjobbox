import React from 'react';
import {
  ArrowRight,
  Globe2,
  Layers,
  Rocket,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import {
  getPublishedCountries,
  getPublishedToolCategories,
  getPublishedTools,
} from '../data';
import { QUICK_ACCESS_CATEGORY_SLUGS } from '../data/toolCategories';
import { CategoryIcon3D } from '../components/CategoryIcon3D';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { GlobalSearchBar } from '../components/SearchBar';
import { CountryFlagTile, FaqAccordion, ToolCard } from '../components/SharedUI';

const HERO_IMG = '/src/assets/images/hero_exam_3d_1797762500727.jpg';
const ELIGIBILITY_IMG = '/src/assets/images/banner_eligibility_3d_1797762501726.jpg';
const AGE_CALC_IMG = '/src/assets/images/banner_age_calc_3d_1797762508444.jpg';
const PRACTICE_IMG = '/src/assets/images/banner_practice_3d_1797762500475.jpg';

const QUICK_ACCESS_LABELS: Record<string, { line1: string; line2: string; gradient: string; ring: string; glow: string }> = {
  'exam-eligibility-checker': {
    line1: 'Exam',
    line2: 'Eligibility',
    gradient: 'from-[#1D4ED8] via-[#2563EB] to-[#0284C7]',
    ring: 'border-[#60A5FA]/80',
    glow: 'shadow-[0_12px_28px_-8px_rgba(37,99,235,0.55)]',
  },
  'age-date-calculators': {
    line1: 'Age & Date',
    line2: 'Calculators',
    gradient: 'from-[#F59E0B] via-[#EA580C] to-[#D97706]',
    ring: 'border-[#FDE047]/80',
    glow: 'shadow-[0_12px_28px_-8px_rgba(245,158,11,0.55)]',
  },
  'qualification-education': {
    line1: 'Qualification',
    line2: '& Education',
    gradient: 'from-[#0D9488] via-[#06B6D4] to-[#0284C7]',
    ring: 'border-[#20D9F2]/80',
    glow: 'shadow-[0_12px_28px_-8px_rgba(6,182,212,0.52)]',
  },
  'mock-test-practice-tools': {
    line1: 'Mock Test',
    line2: '& Practice',
    gradient: 'from-[#DB2777] via-[#9333EA] to-[#6D28D9]',
    ring: 'border-[#F472B6]/80',
    glow: 'shadow-[0_12px_28px_-8px_rgba(192,38,211,0.55)]',
  },
};

const FEATURED_SLUGS = [
  'exam-age-limit-calculator',
  'exam-eligibility-checker',
  'exam-percentage-calculator',
  'exam-countdown-calculator',
];

const HOME_FAQS = [
  {
    question: 'What is RajJobBox and how does it relate to RajToolBox?',
    answer:
      'RajJobBox (rajjobbox.online) is an international examination, recruitment, and career tools platform founded by Raj Singh Sengar as part of the RajToolBox Network.',
  },
  {
    question: 'Which countries are supported on RajJobBox?',
    answer:
      'RajJobBox supports 10 countries: India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan—each with localized currency defaults, grading scales, and relevant tools.',
  },
  {
    question: 'Are eligibility and age calculator results officially binding?',
    answer:
      'No. All calculators evaluate the exact criteria and cut-off dates you enter. Final eligibility, reservations, age relaxations, and cut-off marks are determined solely by the official recruitment notification and conducting authority.',
  },
  {
    question: 'How does saving tools and remembering my country work?',
    answer:
      'Bookmarking tools with the heart icon and selecting a preferred country are saved locally in your browser via localStorage so your preferences stay ready with zero login required.',
  },
  {
    question: 'Are all tools free to use?',
    answer:
      'Yes. Every published calculator, converter, study planner, and application tracker on RajJobBox runs directly in your browser at zero cost.',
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
  const toolCategories = getPublishedToolCategories();
  const allTools = getPublishedTools();

  const quickCategories = QUICK_ACCESS_CATEGORY_SLUGS.map((slug) =>
    toolCategories.find((tc) => tc.slug === slug)
  ).filter((tc): tc is NonNullable<typeof tc> => Boolean(tc));

  const featuredTools = FEATURED_SLUGS.map((slug) =>
    allTools.find((t) => t.slug === slug)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  const popularTools = allTools.filter((t) => t.popular).slice(0, 6);
  const recentTools = [...allTools].sort((a, b) => b.addedOrder - a.addedOrder).slice(0, 6);

  const withCountry = (path: string) =>
    preferredCountry ? `${path}${path.includes('?') ? '&' : '?'}country=${encodeURIComponent(preferredCountry)}` : path;

  return (
    <div className="overflow-x-clip">
      {/* 1. 3D Exam Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10133F] via-[#1C2175] to-[#4C1D95] border-b border-white/10">
        {/* Ambient neon glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#4169FF]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-[#8B35F5]/40 blur-3xl" />
        <div className="pointer-events-none absolute top-10 right-10 w-56 h-56 rounded-full bg-[#20D9F2]/25 blur-3xl animate-pulse-ring" />

        {/* Full-bleed background 3D art */}
        <img
          src={HERO_IMG}
          alt="3D exam preparation illustration featuring student with laptop, checklist, books, and trophy"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute inset-0 w-full h-full object-cover object-right opacity-95 select-none pointer-events-none"
        />
        {/* Readability gradient scrim on left side */}
        <div className="hidden sm:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10133F] via-[#10133F]/82 to-transparent lg:via-[#10133F]/68" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#20D9F2]">
              EXAM TOOLS · ELIGIBILITY · PREPARATION · RESULTS
            </p>

            <h1
              className="mt-2.5 font-display font-extrabold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(1.85rem, 4.4vw, 3.25rem)', textWrap: 'balance' }}
            >
              All-in-One{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20D9F2] via-[#7DD3FC] to-[#E879F9]">
                Exam &amp; Job Tools
              </span>{' '}
              Platform
            </h1>

            <p className="mt-3 text-sm sm:text-base text-slate-200/95 max-w-lg leading-relaxed">
              Eligibility, Age, Marks, Negative Marking, Study Planners, Salary Converters and {allTools.length} interactive Exam Utilities for Every Aspirant.
            </p>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <a
                href="/tools"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tools');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B14CFF] via-[#8B35F5] to-[#4169FF] hover:brightness-110 text-white px-6 py-3 text-sm font-extrabold shadow-[0_10px_28px_-4px_rgba(177,76,255,0.75)] border border-white/40 transition-all whitespace-nowrap"
              >
                <span>Explore Exam Tools</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/categories"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/categories');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md text-white px-5 py-3 text-sm font-bold border border-white/25 transition-colors whitespace-nowrap"
              >
                <span>15 Categories</span>
              </a>
            </div>
          </div>

          {/* Mobile hero illustration below copy so it never obscures text */}
          <div className="mt-6 sm:hidden rounded-2xl overflow-hidden border border-white/20 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] aspect-[16/9]">
            <img
              src={HERO_IMG}
              alt="3D exam preparation illustration featuring student with laptop, checklist, books, and trophy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[75%_center]"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14 py-6 sm:py-9">
        {/* 2. Four Quick Access Category Cards */}
        <section aria-label="Quick Access Categories" className="-mt-1 sm:-mt-2">
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {quickCategories.map((cat) => {
              const style = QUICK_ACCESS_LABELS[cat.slug] || {
                line1: cat.shortName,
                line2: '',
                gradient: cat.cardGradient,
                ring: cat.ringColor,
                glow: cat.glowShadow,
              };
              return (
                <a
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/category/${cat.slug}`);
                  }}
                  className={`group relative shrink-0 w-[225px] sm:w-auto rounded-2xl bg-gradient-to-br ${style.gradient} ${style.glow} border-2 ${style.ring} p-3.5 sm:p-4 flex items-center gap-3.5 overflow-hidden hover:-translate-y-0.5 transition-transform`}
                >
                  <span className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20 blur-xl" />
                  <span className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                  <CategoryIcon3D
                    iconName={cat.iconName}
                    gradient={cat.iconGradient}
                    size="sm"
                    className="rounded-xl"
                  />
                  <div className="min-w-0 relative z-10">
                    <p className="font-display font-extrabold text-sm sm:text-[15px] text-white leading-tight drop-shadow-xs">
                      {style.line1}
                      {style.line2 && (
                        <>
                          <br />
                          {style.line2}
                        </>
                      )}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* 3. Global Search Bar & Inline Filters */}
        <section aria-label="Search Exam Tools">
          <GlobalSearchBar
            preferredCountry={preferredCountry}
            onChangePreferredCountry={onChangePreferredCountry}
            onNavigate={onNavigate}
            showFilterButton
          />
        </section>

        {/* 4. Popular Exam Tool Categories — Slow Auto-Scrolling 15-Category Carousel */}
        <section id="popular-categories">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B35F5] to-[#4169FF] flex items-center justify-center text-white shadow-sm shrink-0">
                <Rocket className="w-4 h-4" />
              </span>
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#10133F] dark:text-white truncate">
                Popular Exam Tool Categories
              </h2>
            </div>
            <a
              href="/categories"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/categories');
              }}
              className="text-xs sm:text-sm font-extrabold text-[#8B35F5] dark:text-[#FFC928] hover:underline whitespace-nowrap shrink-0"
            >
              View All →
            </a>
          </div>
          <CategoryCarousel categories={toolCategories} onNavigate={onNavigate} />
        </section>

        {/* 5. Explore Exam Tools by Country (10 Countries with SVG Flags) */}
        <section id="countries">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4169FF] to-[#8B35F5] flex items-center justify-center text-white shadow-sm shrink-0">
                <Globe2 className="w-4 h-4" />
              </span>
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#10133F] dark:text-white">
                Explore Exam Tools by Country
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <select
                aria-label="Remember my country"
                value={preferredCountry}
                onChange={(e) => onChangePreferredCountry(e.target.value)}
                className="rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] px-2.5 py-1.5 text-xs font-bold text-[#10133F] dark:text-slate-100"
              >
                <option value="">All Countries</option>
                {countries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.displayName || c.name}
                  </option>
                ))}
              </select>
              <a
                href="/countries"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/countries');
                }}
                className="text-xs sm:text-sm font-extrabold text-[#8B35F5] dark:text-[#20D9F2] hover:underline whitespace-nowrap shrink-0"
              >
                View All →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-5 lg:grid-cols-10 gap-2 sm:gap-2.5">
            {countries.map((country) => (
              <CountryFlagTile
                key={country.id}
                country={country}
                isSelected={preferredCountry === country.slug}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>

        {/* 6. Plan & Prepare for Your Exams (Dual 3D Promo Banner) */}
        <section id="plan-prepare">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Eligibility Promo */}
            <div className="relative rounded-3xl border border-[#C7D2FE] dark:border-white/15 bg-gradient-to-br from-[#EEF2FF] via-[#F5F3FF] to-[#E0E7FF] dark:from-[#1B1F60] dark:via-[#231D66] dark:to-[#172054] p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(139,53,245,0.28)] overflow-hidden grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-4 items-center">
              <div className="rounded-2xl overflow-hidden shadow-md border border-white/70 dark:border-white/20 aspect-[4/3] bg-[#E8E6FF]">
                <img
                  src={ELIGIBILITY_IMG}
                  alt="3D exam eligibility clipboard with green checkmarks and magnifying glass"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#10133F] dark:text-white leading-tight">
                  Check Your Exam Eligibility
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4C567A] dark:text-slate-300 leading-relaxed">
                  Verify qualification, age limit and criteria against your official notice.
                </p>
                <a
                  href={withCountry('/tool/exam-eligibility-checker')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(withCountry('/tool/exam-eligibility-checker'));
                  }}
                  className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B35F5] to-[#B14CFF] hover:brightness-110 text-white px-4 py-2 text-xs sm:text-sm font-bold shadow-[0_8px_18px_-4px_rgba(139,53,245,0.6)] transition-all whitespace-nowrap"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Age Calculator Promo */}
            <div className="relative rounded-3xl border border-[#BAE6FD] dark:border-white/15 bg-gradient-to-br from-[#ECFEFF] via-[#EFF6FF] to-[#E0F2FE] dark:from-[#0F2A5C] dark:via-[#172863] dark:to-[#13224A] p-5 sm:p-6 shadow-[0_14px_34px_-12px_rgba(32,217,242,0.28)] overflow-hidden grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-4 items-center">
              <div className="rounded-2xl overflow-hidden shadow-md border border-white/70 dark:border-white/20 aspect-[4/3] bg-[#E0F2FE]">
                <img
                  src={AGE_CALC_IMG}
                  alt="3D calendar, clock, and calculator for exam age limit calculation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#10133F] dark:text-white leading-tight">
                  Calculate Your Age for Exams
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4C567A] dark:text-slate-300 leading-relaxed">
                  Check exact age, cut-off dates and user-entered relaxation periods.
                </p>
                <a
                  href={withCountry('/tool/exam-age-limit-calculator')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(withCountry('/tool/exam-age-limit-calculator'));
                  }}
                  className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2836C9] to-[#0EA5E9] hover:brightness-110 text-white px-4 py-2 text-xs sm:text-sm font-bold shadow-[0_8px_18px_-4px_rgba(14,165,233,0.55)] transition-all whitespace-nowrap"
                >
                  <span>Age Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Practice & Assess Your Skills Banner */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#10133F] via-[#2836C9] to-[#6D28D9] border border-white/15 shadow-[0_18px_42px_-12px_rgba(16,19,63,0.45)]">
          <img
            src={PRACTICE_IMG}
            alt="3D illustration of stopwatch timer, mock test sheets, notebooks, and gold star badge"
            referrerPolicy="no-referrer"
            className="hidden sm:block absolute inset-0 w-full h-full object-cover object-right opacity-95 pointer-events-none select-none"
          />
          <div className="hidden sm:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10133F] via-[#10133F]/85 to-transparent" />
          <div className="relative p-6 sm:p-9 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#20D9F2]">
              Practice &amp; Assess Your Skills
            </p>
            <h2 className="mt-1.5 font-display text-xl sm:text-3xl font-extrabold text-white leading-tight">
              Score Mock Tests &amp; Plan Smarter Study Hours
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
              Calculate negative marking deductions accurately, generate weekly revision timetables, and monitor your preparation checklist locally.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={withCountry('/tool/negative-marking-calculator')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(withCountry('/tool/negative-marking-calculator'));
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC928] hover:brightness-105 text-[#10133F] px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-md whitespace-nowrap"
              >
                <span>Negative Marking Tool</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={withCountry('/tool/study-timetable-generator')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(withCountry('/tool/study-timetable-generator'));
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white px-5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap"
              >
                <span>Study Timetable</span>
              </a>
            </div>
          </div>
        </section>

        {/* 8. Platform Benefits Strip (5 Items matching screenshot) */}
        <section
          aria-label="Platform Benefits"
          className="rounded-2xl border border-[#D9D6FE] dark:border-white/12 bg-white/95 dark:bg-[#13184A] shadow-[0_8px_24px_-12px_rgba(40,54,201,0.18)] px-4 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EDE9FE] dark:divide-white/10"
        >
          {[
            { icon: Zap, label: 'Accurate &\nEasy Tools', color: 'text-[#F59E0B]' },
            { icon: ShieldCheck, label: 'Latest Exam\nUtilities', color: 'text-[#10B981]' },
            { icon: Layers, label: 'Multiple Exam\nCategories', color: 'text-[#8B35F5]' },
            { icon: Users, label: 'For Students &\nJob Aspirants', color: 'text-[#F97316]' },
            { icon: Globe2, label: 'International\nExam Tools', color: 'text-[#0EA5E9]' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2.5 pt-3 sm:pt-0 lg:px-3 text-left"
              >
                <Icon className={`w-6 h-6 shrink-0 ${item.color}`} aria-hidden="true" />
                <span className="text-xs font-extrabold text-[#10133F] dark:text-slate-100 leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </div>
            );
          })}
        </section>

        {/* 9. Featured Exam Tools */}
        <section id="featured-tools">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FFC928] to-[#F97316] flex items-center justify-center text-[#10133F] shadow-sm shrink-0">
                <Star className="w-4 h-4 fill-current" />
              </span>
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#10133F] dark:text-white truncate">
                Featured Exam Tools
              </h2>
            </div>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools');
              }}
              className="text-xs sm:text-sm font-extrabold text-[#8B35F5] dark:text-[#20D9F2] hover:underline whitespace-nowrap shrink-0"
            >
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredTools.map((tool) => (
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

        {/* 10. Popular Tools */}
        <section id="popular-tools">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#10133F] dark:text-white">
                Popular Tools
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#5B6488] dark:text-slate-300">
                Fast browser-based calculators trusted across 10 countries.
              </p>
            </div>
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools');
              }}
              className="text-xs sm:text-sm font-extrabold text-[#8B35F5] dark:text-[#20D9F2] hover:underline whitespace-nowrap shrink-0"
            >
              All {allTools.length} Tools →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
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

        {/* 11. Recently Added Tools */}
        <section id="recent-tools">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#10133F] dark:text-white">
                Recently Added Tools
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#5B6488] dark:text-slate-300">
                Newest exam planning, academic conversion, and career calculators.
              </p>
            </div>
            <a
              href="/search?sort=recent"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/search?sort=recent');
              }}
              className="text-xs sm:text-sm font-extrabold text-[#8B35F5] dark:text-[#20D9F2] hover:underline whitespace-nowrap shrink-0"
            >
              Browse Recent →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {recentTools.map((tool) => (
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

        {/* 12. FAQ Section */}
        <section id="faq">
          <div className="mb-4">
            <h2 className="font-display text-lg sm:text-2xl font-extrabold text-[#10133F] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={HOME_FAQS} />
        </section>
      </div>
    </div>
  );
}
