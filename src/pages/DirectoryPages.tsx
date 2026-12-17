import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, Shield } from 'lucide-react';
import {
  getArticleBySlug,
  getCountryBySlug,
  getPublishedArticles,
  getPublishedCountries,
  getPublishedExams,
  getPublishedTools,
} from '../data';
import { Breadcrumbs, CountryCard, ExamCard, FaqAccordion, ToolCard } from '../components/SharedUI';

export function GovernmentExamsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const countries = getPublishedCountries();
  const exams = getPublishedExams().filter((e) => e.sector === 'Government');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Government Exams' }]} onNavigate={onNavigate} />
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          Government &amp; Civil Service Examinations
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
          Verified official civil service, federal hiring, and public administration examination guides across launch countries.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {exams.map((ex) => {
          const cname = countries.find((c) => c.slug === ex.countrySlug)?.name || '';
          return <ExamCard key={ex.id} exam={ex} countryName={cname} onNavigate={onNavigate} />;
        })}
      </div>
    </div>
  );
}

export function PrivateJobsPage({
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const countries = getPublishedCountries();
  const careerTools = getPublishedTools().filter((t) => t.category === 'Job & Career');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Private Jobs' }]} onNavigate={onNavigate} />
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          Private Sector Recruitment &amp; Career Preparation
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
          Use RajJobBox’s salary, hourly conversion, work experience, notice period, resume checklist, and application tracking tools for private-sector roles worldwide.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          Career &amp; Compensation Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {careerTools.map((t) => (
            <ToolCard
              key={t.id}
              tool={t}
              onNavigate={onNavigate}
              bookmarked={bookmarks.includes(t.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          Explore Country Career Markets
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {countries.map((c) => (
            <CountryCard key={c.id} country={c} onNavigate={onNavigate} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function ArticlesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const publishedArticles = getPublishedArticles();
  const countries = getPublishedCountries();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Articles' }]} onNavigate={onNavigate} />

      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          Articles &amp; Examination Briefings
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300">
          Published articles on RajJobBox appear here once editorial verification is complete.
        </p>
      </div>

      {publishedArticles.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-8">
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
            New Career &amp; Examination Articles Coming Soon
          </h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed max-w-2xl">
            Our editorial guides are currently in draft review and will appear publicly here once finalized and verified against official sources. In the meantime, explore our 10 Country Portals, verified Examination Specifications, and 18 Interactive Tools.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/countries')}
              className="rounded-xl bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020] px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Browse 10 Countries
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#172554] dark:text-white cursor-pointer"
            >
              Open 18 Career Tools
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {publishedArticles.map((art) => {
            const cname = countries.find((c) => c.slug === art.countrySlug)?.name || '';
            return (
              <a
                key={art.id}
                href={`/article/${art.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/article/${art.slug}`);
                }}
                className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 hover:border-[#243B75]"
              >
                <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">{cname}</p>
                <h2 className="mt-1.5 text-lg font-bold text-[#101B3D] dark:text-white">{art.title}</h2>
                <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300">{art.introduction}</p>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ArticleDetailPage({
  slug,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  slug: string;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const article = getArticleBySlug(slug);
  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101B3D] dark:text-white">Article Not Published</h1>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          This article is either in draft status or unavailable.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/articles')}
          className="mt-5 rounded-xl bg-[#243B75] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Back to Articles
        </button>
      </div>
    );
  }

  const country = getCountryBySlug(article.countrySlug);
  const tools = getPublishedTools().filter((t) => article.relatedToolSlugs.includes(t.slug));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Articles', path: '/articles' },
          { label: article.title },
        ]}
        onNavigate={onNavigate}
      />

      <header>
        <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
          {country?.name} · {article.publishedAt || 'Published Guide'}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          {article.title}
        </h1>
        <p className="mt-3 text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
          {article.introduction}
        </p>
      </header>

      <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8 space-y-4 text-base text-[#172554] dark:text-slate-200 leading-relaxed">
        {article.mainContent.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {article.tables &&
        article.tables.map((tbl) => (
          <div key={tbl.caption} className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] overflow-hidden">
            <div className="px-6 py-3.5 border-b border-[#DCE4F2] dark:border-slate-800 font-bold text-sm text-[#101B3D] dark:text-white">
              {tbl.caption}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F4F7FF] dark:bg-slate-900">
                  <tr>
                    {tbl.headers.map((h) => (
                      <th key={h} className="px-5 py-3 font-semibold text-xs text-[#64748B] dark:text-slate-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4F2] dark:divide-slate-800">
                  {tbl.rows.map((r, idx) => (
                    <tr key={idx}>
                      {r.map((cell, ci) => (
                        <td key={ci} className="px-5 py-3">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

      {article.officialSources.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-[#101B3D] dark:text-white mb-2">Official Sources</h2>
          <ul className="space-y-1.5">
            {article.officialSources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
                >
                  <span>{src.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {article.faqs.length > 0 && <FaqAccordion faqs={article.faqs} />}

      {tools.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-4">Related Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tools.map((t) => (
              <ToolCard
                key={t.id}
                tool={t}
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(t.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export function CareerGuidesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const steps = [
    {
      title: '01. Verify Official Notification & Eligibility',
      desc: 'Start with the official conducting authority portal for your country. Enter the exact notified cut-off date, age limits, and qualification requirements into our Exam Age Limit Calculator and Exam Eligibility Checker.',
      toolPath: '/tool/exam-eligibility-checker',
      toolLabel: 'Open Eligibility Checker',
    },
    {
      title: '02. Build a Realistic Preparation Schedule',
      desc: 'Estimate total syllabus and revision hours with Study Time Calculator, generate a balanced weekly plan in Study Timetable Generator, and log daily blocks in Daily Study Planner.',
      toolPath: '/tool/study-timetable-generator',
      toolLabel: 'Open Timetable Generator',
    },
    {
      title: '03. Track Mock Accuracy & Marks Conversion',
      desc: 'Evaluate practice tests using Negative Marking Calculator and convert university CGPA transcripts accurately using the CGPA to Percentage Converter.',
      toolPath: '/tool/negative-marking-calculator',
      toolLabel: 'Open Negative Marking Calculator',
    },
    {
      title: '04. Prepare Applications, Salary & Resume',
      desc: 'Audit your CV with the transparent Resume Score Checklist, calculate total work duration, verify take-home compensation, and manage every submission in Job Application Tracker.',
      toolPath: '/tool/job-application-tracker',
      toolLabel: 'Open Application Tracker',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Career Guides' }]} onNavigate={onNavigate} />
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
          International Career &amp; Exam Preparation Guides
        </h1>
        <p className="mt-2 text-base text-[#64748B] dark:text-slate-300">
          A practical 4-stage workflow connecting verified official rules with RajJobBox’s 18 preparation tools.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {steps.map((s) => (
          <div key={s.title} className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">{s.title}</h2>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
            <div className="mt-5 pt-3 border-t border-[#DCE4F2] dark:border-slate-800">
              <a
                href={s.toolPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(s.toolPath);
                }}
                className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
              >
                {s.toolLabel} →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]} onNavigate={onNavigate} />

      <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
          About RajJobBox
        </h1>
        <p className="text-base text-[#172554] dark:text-slate-200 leading-relaxed">
          <strong>RajJobBox</strong> (https://rajjobbox.online) is an international jobs, competitive examinations, recruitment guidance, and career tools platform founded by <strong>Raj Singh Sengar</strong> as part of the <strong>RajToolBox Network</strong>.
        </p>
        <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
          Our mission — <em>Explore Opportunities. Prepare. Succeed.</em> — is built on three principles: country-authentic examination coverage, transparent source verification without fabricated dates or vacancies, and 100% free browser-based preparation tools.
        </p>
        <div className="pt-4 border-t border-[#DCE4F2] dark:border-slate-800 flex flex-wrap gap-6 text-sm text-[#64748B] dark:text-slate-300">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#EAB308]" />
            <span>Founder: Raj Singh Sengar</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#243B75] dark:text-[#06B6D4]" />
            <a href="mailto:rajdailytools@gmail.com" className="hover:underline">rajdailytools@gmail.com</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Official Link / Correction');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]} onNavigate={onNavigate} />

      <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">Contact RajJobBox</h1>
        <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
          Have a correction, official examination source update, or country suggestion? Reach us directly at{' '}
          <a href="mailto:rajdailytools@gmail.com" className="font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline">
            rajdailytools@gmail.com
          </a>{' '}
          or compose your inquiry below.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#16A34A] font-bold">
              <CheckCircle2 className="w-5 h-5" />
              <span>Inquiry Prepared</span>
            </div>
            <p className="text-sm text-[#172554] dark:text-slate-200">
              Thank you, {name}. Click below to send this directly via your email client to rajdailytools@gmail.com.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`mailto:rajdailytools@gmail.com?subject=${encodeURIComponent(`[RajJobBox] ${topic} — ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                className="rounded-xl bg-[#243B75] text-white px-4 py-2 text-xs font-semibold"
              >
                Open Email Draft
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3.5 py-2.5 text-sm"
                  placeholder="Full name"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3.5 py-2.5 text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3.5 py-2.5 text-sm"
              >
                <option value="Official Link / Correction">Official Link / Correction</option>
                <option value="Request New Country">Request New Country</option>
                <option value="Tool Feedback">Tool Feedback</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">Message</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3.5 py-2.5 text-sm"
                placeholder="Share details or official source links..."
              />
            </div>
            {error && <p className="text-sm font-medium text-[#DC2626]">{error}</p>}
            <button
              type="submit"
              className="rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Submit Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
