import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/schema';

export interface Crumb {
  name: string;
  path: string;
}

export function PageHero({
  kicker,
  title,
  lead,
  crumbs,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const all = [{ name: 'Start', path: '/' }, ...crumbs];
  return (
    <section className="grain relative overflow-hidden bg-ink pb-14 pt-32 text-paper sm:pb-20 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #5ce1e6 0%, transparent 65%)' }}
      />
      <JsonLd data={buildBreadcrumbJsonLd(all)} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Brotkrumen" className="mb-8 text-xs text-paper/55">
          <ol className="flex flex-wrap items-center gap-1.5">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
                {i < all.length - 1 ? (
                  <Link href={c.path} className="hover:text-paper">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-paper/80">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-volt">{kicker}</p>
        <h1 className="font-display mt-4 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
