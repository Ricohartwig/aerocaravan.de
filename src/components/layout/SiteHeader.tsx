'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { MAIN_NAV } from '@/config/content';
import { SITE_CONFIG } from '@/config/seo';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activeHref = MAIN_NAV.map((i) => i.href as string)
    .filter((h) => pathname === h || pathname.startsWith(`${h}/`))
    .sort((a, b) => b.length - a.length)[0];

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <Logo />
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
          {MAIN_NAV.map((item) => {
            const active = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${active ? 'text-volt' : 'text-paper/80 hover:text-paper'}`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-2 text-sm font-semibold text-paper transition hover:border-volt hover:text-volt"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {SITE_CONFIG.phoneDisplay}
          </a>
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="fixed inset-0 top-[84px] z-40 bg-ink/97 px-6 pt-6 backdrop-blur lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display border-b border-paper/10 py-4 text-2xl font-bold text-paper"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/rechner/autarkie-v2l" onClick={() => setOpen(false)} className="border-b border-paper/10 py-4 text-paper/80">
              Autarkie- & V2L-Rechner
            </Link>
            <Link href="/rechner/wohnwagen-finder" onClick={() => setOpen(false)} className="border-b border-paper/10 py-4 text-paper/80">
              Wohnwagen-Finder
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-volt px-5 py-3.5 font-semibold text-ink"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
