import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { RATGEBER, RECHNER, type RatgeberMeta } from '@/config/content';
import { buildFaqJsonLd, buildTechArticleJsonLd } from '@/lib/schema';

export function ArticleLayout({
  meta,
  faqs,
  wide,
  children,
}: {
  meta: RatgeberMeta;
  faqs?: { question: string; answer: string }[];
  wide?: ReactNode;
  children: ReactNode;
}) {
  const date = new Date(meta.dateModified).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  const others = RATGEBER.filter((r) => r.slug !== meta.slug);
  const jsonLd: object[] = [
    buildTechArticleJsonLd({ title: meta.title, description: meta.description, slug: meta.slug, dateModified: meta.dateModified }),
  ];
  if (faqs?.length) jsonLd.push(buildFaqJsonLd(faqs));

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        kicker={meta.kicker}
        title={meta.title}
        lead={meta.description}
        crumbs={[
          { name: 'Ratgeber', path: '/ratgeber' },
          { name: meta.shortTitle, path: `/ratgeber/${meta.slug}` },
        ]}
      >
        <p className="mt-8 flex flex-wrap gap-6 text-sm text-paper/60">
          <span className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4" aria-hidden="true" /> Aktualisiert am {date}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" aria-hidden="true" /> {meta.readingMinutes} Minuten Lesezeit
          </span>
        </p>
      </PageHero>

      <div className="bg-paper py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="prose-carwo min-w-0">{children}</article>
          <aside className="space-y-10 lg:sticky lg:top-8 lg:self-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Selbst rechnen</p>
              <ul className="mt-3 space-y-2">
                {RECHNER.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex items-center justify-between gap-3 rounded-xl bg-fog px-4 py-3 text-sm font-semibold hover:bg-volt">
                      {r.title}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">Weitere Ratgeber</p>
              <ul className="mt-3 divide-y divide-mist border-y border-mist">
                {others.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/ratgeber/${r.slug}`} className="block py-3 text-sm font-medium hover:text-volt-deep">
                      {r.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        {wide && <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8">{wide}</div>}
      </div>

      {faqs?.length ? (
        <section className="bg-fog py-14 sm:py-20" aria-labelledby="faq">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 id="faq" className="font-display text-3xl font-extrabold tracking-tight">
              Häufige Fragen
            </h2>
            <div className="mt-8 divide-y divide-mist border-y border-mist">
              {faqs.map((f) => (
                <details key={f.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold">
                    {f.question}
                    <span className="mt-0.5 text-xl leading-none text-volt-deep transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-steel">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

export function Figure({ children }: { children: ReactNode }) {
  return <div className="not-prose my-10 rounded-3xl bg-fog p-5 sm:p-8">{children}</div>;
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="my-8 border-l-4 border-volt bg-ink p-6 text-paper/80">
      <p className="font-display text-lg font-bold text-volt">{title}</p>
      <div className="mt-2 text-[0.975rem] leading-relaxed [&_strong]:text-paper">{children}</div>
    </div>
  );
}
