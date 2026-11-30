import Link from 'next/link';

export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const text = tone === 'light' ? 'text-paper' : 'text-ink';
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${text}`} aria-label="CarWo Dresden – Startseite">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
        <rect width="34" height="34" rx="9" className="fill-volt" />
        <path d="M6 21c5-9 13-11 22-8" fill="none" stroke="#0b1215" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M6 26c6-5 12-6 19-4" fill="none" stroke="#0b1215" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        <circle cx="26.5" cy="12.6" r="2.2" fill="#0b1215" />
      </svg>
      <span className="leading-none">
        <span className="font-display block text-[1.35rem] font-extrabold tracking-tight">CarWo</span>
        <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.22em] opacity-70">E-Caravan Dresden</span>
      </span>
    </Link>
  );
}
