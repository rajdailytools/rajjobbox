import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Calculator } from 'lucide-react';

export const inputClass =
  'w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3.5 py-2.5 text-sm text-[#172554] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:border-transparent transition-colors';

export const labelClass =
  'block text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5';

export function CopyResultButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard API unavailable
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#243B75] dark:text-cyan-300 hover:bg-[#F4F7FF] dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'Copied' : 'Copy Result'}</span>
    </button>
  );
}

export function ToolActions({
  onCalculate,
  onReset,
  calculateLabel = 'Calculate',
}: {
  onCalculate?: () => void;
  onReset: () => void;
  calculateLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {onCalculate && (
        <button
          type="button"
          onClick={onCalculate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:hover:bg-cyan-500 text-white dark:text-[#0B1020] px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Calculator className="w-4 h-4" />
          <span>{calculateLabel}</span>
        </button>
      )}
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-[#F4F7FF] dark:hover:bg-slate-800 text-[#172554] dark:text-slate-200 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Reset</span>
      </button>
    </div>
  );
}

export function ResultPanel({
  title,
  copyText,
  children,
}: {
  title: string;
  copyText?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6 rounded-2xl border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-[#101B3D]/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE4F2] dark:border-slate-700/80">
        <h3 className="text-base font-bold text-[#101B3D] dark:text-white">{title}</h3>
        {copyText && <CopyResultButton text={copyText} />}
      </div>
      <div className="pt-4">{children}</div>
    </div>
  );
}

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mt-4 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm font-medium text-[#DC2626] dark:text-red-300"
    >
      {message}
    </div>
  );
}

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', label: 'India (INR ₹)' },
  { code: 'USD', symbol: '$', label: 'United States (USD $)' },
  { code: 'GBP', symbol: '£', label: 'United Kingdom (GBP £)' },
  { code: 'CAD', symbol: 'C$', label: 'Canada (CAD C$)' },
  { code: 'AUD', symbol: 'A$', label: 'Australia (AUD A$)' },
  { code: 'EUR', symbol: '€', label: 'Eurozone / DE / FR (EUR €)' },
  { code: 'JPY', symbol: '¥', label: 'Japan (JPY ¥)' },
  { code: 'AED', symbol: 'AED ', label: 'UAE (AED)' },
  { code: 'SGD', symbol: 'S$', label: 'Singapore (SGD S$)' },
];
