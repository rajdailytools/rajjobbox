import React, { useState } from 'react';
import { CheckCircle2, Mail, Shield } from 'lucide-react';
import { Breadcrumbs } from '../components/SharedUI';

export function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]} onNavigate={onNavigate} />

      <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
          About RajJobBox
        </h1>
        <p className="text-base text-[#172554] dark:text-slate-200 leading-relaxed">
          <strong>RajJobBox</strong> (https://rajjobbox.online) is an international examination, recruitment, and career tools platform founded by <strong>Raj Singh Sengar</strong> as part of the <strong>RajToolBox Network</strong>.
        </p>
        <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
          Our mission — <em>Explore Opportunities. Prepare. Succeed.</em> — focuses on fast, accurate, browser-based calculators, converters, planners, and application trackers tailored across 10 launch countries with zero login walls or fabricated claims.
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
  const [topic, setTopic] = useState('Tool Feedback');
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
          Have a tool suggestion, country request, or calculation improvement? Reach us at{' '}
          <a href="mailto:rajdailytools@gmail.com" className="font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline">
            rajdailytools@gmail.com
          </a>{' '}
          or prepare your inquiry below.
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
                <option value="Tool Feedback">Tool Feedback</option>
                <option value="Request New Country">Request New Country</option>
                <option value="Official Link / Correction">Official Link / Correction</option>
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
                placeholder="Share details or tool suggestions..."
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

export function NotFoundPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
      <p className="text-xs font-bold tracking-wider uppercase text-[#243B75] dark:text-[#06B6D4]">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
        We couldn&rsquo;t find that page
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-lg mx-auto">
        The URL you entered does not match a published tool, country hub, or category on RajJobBox.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Go to Homepage
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/tools')}
          className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#172554] dark:text-white cursor-pointer"
        >
          Browse All 18 Tools
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/search')}
          className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#172554] dark:text-white cursor-pointer"
        >
          Search Tools
        </button>
      </div>
    </div>
  );
}
