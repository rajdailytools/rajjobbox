import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  getPublishedArticles,
  getPublishedCategories,
  getPublishedCountries,
  getPublishedExams,
  getPublishedTools,
} from '../data';
import { GlobalSearchBar } from '../components/SearchBar';
import { CategoryCard, CountryCard, ExamCard, FaqAccordion, ToolCard } from '../components/SharedUI';

const HOME_FAQS = [
  {
    question: 'What is RajJobBox and how does it relate to RajToolBox?',
    answer:
      'RajJobBox (rajjobbox.online) is an international examination, recruitment, and career tools platform founded by Raj Singh Sengar as part of the RajToolBox Network.',
  },
  {
    question: 'Which countries are supported on RajJobBox?',
    answer:
      'RajJobBox launches with 10 countries: India, United States, United Kingdom, Canada, Australia, Germany, France, Japan, United Arab Emirates, and Singapore—built on a scalable architecture to expand worldwide.',
  },
  {
    question: 'How does RajJobBox verify examination dates, eligibility, and vacancies?',
    answer:
      'Every examination page distinguishes Confirmed official facts from Historical patterns and marks unverified cycle-specific dates, fees, or vacancy counts as "Not verified yet" with direct links to the official conducting body.',
  },
  {
    question: 'Are all 18 career and examination tools free to use?',
    answer:
      'Yes. All 18 calculators, planners, converters, and trackers run locally in your browser with zero login walls or hidden fees.',
  },
];

export function HomePage({
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const countries = getPublishedCountries();
  const categories = getPublishedCategories();
  const tools = getPublishedTools();
  const popularTools = tools.filter((t) => t.popular).slice(0, 6);
  const exams = getPublishedExams();
  const govExams = exams.filter((e) => e.sector === 'Government').slice(0, 6);
  const publishedArticles = getPublishedArticles();

  return (
    <div>
      {/* 1–4. Premium RajToolBox Master Hero Section */}
      <section className="bg-white dark:bg-[#101B3D]/50 border-b border-[#DCE4F2] dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14 text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#243B75] dark:text-[#06B6D4]">
            RajToolBox Network · Explore Opportunities. Prepare. Succeed.
          </p>

          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-[#101B3D] dark:text-white leading-[1.12] max-w-4xl mx-auto"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.35rem)', textWrap: 'balance' }}
          >
            Explore Jobs, Exams &amp;{' '}
            <span className="text-[#243B75] dark:text-[#06B6D4]">Career Opportunities Worldwide</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#64748B] dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover country-specific government and competitive examinations, verified official recruitment portals, and 18 free browser-based preparation and career calculators.
          </p>

          {/* Prominent Global Search Bar */}
          <div className="mt-8">
            <GlobalSearchBar onNavigate={onNavigate} />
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
              href="/countries"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/countries');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] hover:bg-[#F4F7FF] dark:hover:bg-slate-800 text-[#101B3D] dark:text-white px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse {countries.length} Countries</span>
            </a>
          </div>

          {/* 4-Item Trust Strip (Exact RajToolBox Master Pattern) */}
          <div className="mt-10 pt-7 border-t border-[#DCE4F2] dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-sm font-medium text-[#172554] dark:text-slate-200">
            <div className="inline-flex items-center justify-center gap-2">
              <Globe2 className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
              <span>{countries.length} Global Countries</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-[#EAB308] shrink-0" aria-hidden="true" />
              <span>{tools.length} Working Tools</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
              <span>Official Portal Links</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2">
              <Layers className="w-4 h-4 text-[#243B75] dark:text-cyan-300 shrink-0" aria-hidden="true" />
              <span>{categories.length} Exam Categories</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 py-12">
        {/* 5. Browse Exams by Country (All 10 Countries with Flags) */}
        <section id="countries">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                Browse Exams by Country
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                Country-specific recruitment frameworks, categories, and official authorities across {countries.length} launch nations.
              </p>
            </div>
            <a
              href="/countries"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/countries');
              }}
              className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
            >
              View All {countries.length} Countries →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {countries.map((country) => (
              <CountryCard key={country.id} country={country} onNavigate={onNavigate} />
            ))}
          </div>
        </section>

        {/* 6 & 11. Browse Categories / International Examination Categories */}
        <section id="categories">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                International Examination Categories
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                Explore civil services, public-sector hiring, healthcare licensing, language exams, and private-sector tracks.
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

        {/* 7. Popular Examination Tools */}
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
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 8. Latest Examination Updates (Strict Anti-Fabrication Verification Table) */}
        <section id="updates">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                Verified Examination Directory &amp; Official Portals
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                RajJobBox never invents cycle dates or vacancy figures. Confirm active cycles directly on official authority websites.
              </p>
            </div>
            <a
              href="/search?type=Examination"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/search?type=Examination');
              }}
              className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
            >
              Search All Exams →
            </a>
          </div>

          <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#DCE4F2] dark:border-slate-800 bg-[#F4F7FF] dark:bg-slate-900/60 text-xs text-[#64748B] dark:text-slate-400">
                    <th className="px-5 py-3.5 font-semibold">Examination</th>
                    <th className="px-5 py-3.5 font-semibold">Country</th>
                    <th className="px-5 py-3.5 font-semibold">Conducting Body</th>
                    <th className="px-5 py-3.5 font-semibold">Cycle Dates Status</th>
                    <th className="px-5 py-3.5 font-semibold text-right">Official Portal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4F2] dark:divide-slate-800">
                  {exams.slice(0, 8).map((ex) => {
                    const countryName = countries.find((c) => c.slug === ex.countrySlug)?.name || '';
                    const primaryLink = ex.officialSources[0];
                    return (
                      <tr key={ex.id} className="hover:bg-[#F4F7FF]/60 dark:hover:bg-slate-800/40">
                        <td className="px-5 py-3.5 font-semibold text-[#101B3D] dark:text-white">
                          <a
                            href={`/exam/${ex.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/exam/${ex.slug}`);
                            }}
                            className="hover:text-[#243B75] dark:hover:text-[#06B6D4]"
                          >
                            {ex.title}
                          </a>
                        </td>
                        <td className="px-5 py-3.5 text-[#172554] dark:text-slate-200 whitespace-nowrap">{countryName}</td>
                        <td className="px-5 py-3.5 text-[#64748B] dark:text-slate-300">{ex.conductingOrganization}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span
                            className={`text-xs font-semibold ${
                              ex.importantDates.verification === 'Confirmed'
                                ? 'text-[#16A34A]'
                                : 'text-[#DC2626] dark:text-red-400'
                            }`}
                          >
                            {ex.importantDates.verification === 'Confirmed'
                              ? 'Confirmed Rolling Portal'
                              : 'Not verified yet — Check Official'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          {primaryLink && (
                            <a
                              href={primaryLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                            >
                              <span>Official Site</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 9. Featured Government Recruitment */}
        <section id="government-recruitment">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
                Featured Government &amp; Public Recruitment
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
                Explore civil services and public-sector selection frameworks with verified conducting bodies.
              </p>
            </div>
            <a
              href="/government-exams"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/government-exams');
              }}
              className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
            >
              All Government Exams →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {govExams.map((ex) => {
              const cname = countries.find((c) => c.slug === ex.countrySlug)?.name || '';
              return <ExamCard key={ex.id} exam={ex} countryName={cname} onNavigate={onNavigate} />;
            })}
          </div>
        </section>

        {/* 10 & 12. Career & Preparation Guides + Country-Wise Articles */}
        <section id="guides">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
              <div className="flex items-center gap-2.5 text-[#243B75] dark:text-[#06B6D4]">
                <BookOpen className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Career &amp; Preparation Guides</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#101B3D] dark:text-white">
                Structured International Exam Preparation
              </h2>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Start every application by checking official eligibility, mapping your syllabus load, and tracking deadlines cleanly across public and private tracks.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/career-guides"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/career-guides');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020] px-4 py-2 text-xs font-semibold"
                >
                  <span>Open Career Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/tool/exam-eligibility-checker"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/tool/exam-eligibility-checker');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#172554] dark:text-slate-200"
                >
                  <span>Check Exam Eligibility</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
              <div className="flex items-center gap-2.5 text-[#EAB308]">
                <Globe2 className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#243B75] dark:text-[#06B6D4]">
                  Country-Wise Articles
                </span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#101B3D] dark:text-white">
                Editorial Articles &amp; Country Briefings
              </h2>
              {publishedArticles.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {publishedArticles.slice(0, 4).map((art) => (
                    <li key={art.id}>
                      <a
                        href={`/article/${art.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/article/${art.slug}`);
                        }}
                        className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                      >
                        {art.title} →
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                  Country-wise examination briefings and preparation articles are currently in editorial review. Explore our 10 published Country Portals and verified Exam Guides in the meantime.
                </p>
              )}
              <div className="mt-5">
                <a
                  href="/articles"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/articles');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                >
                  <span>Visit Articles Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 13. Why Choose RajJobBox? (RajToolBox 3-Card Trust Stack) */}
        <section id="why-rajjobbox">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
              Why Choose RajJobBox?
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              Built with the RajToolBox Network commitment to accuracy, browser privacy, and fast access.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-[#16A34A] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#101B3D] dark:text-white">
                Source-Verified Transparency
              </h3>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Confirmed facts, historical patterns, and unverified cycle dates are clearly labeled with direct links to official conducting organizations—never invented figures.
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
                Each country section reflects authentic local recruitment terminology, currencies, and qualification pathways—free forever with no paywalls.
              </p>
            </div>
          </div>
        </section>

        {/* 14. Frequently Asked Questions */}
        <section id="faq">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={HOME_FAQS} />
        </section>

        {/* 15. Related Tools & Resources Strip */}
        <section className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
              Ready to plan your next application or exam?
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              Combine our Job Application Tracker, Exam Age Limit Calculator, and Country Guides in one workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/tool/job-application-tracker"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tool/job-application-tracker');
              }}
              className="rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Open Job Tracker
            </a>
            <a
              href="/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/search');
              }}
              className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#172554] dark:text-white hover:bg-[#F4F7FF] dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Advanced Search
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
