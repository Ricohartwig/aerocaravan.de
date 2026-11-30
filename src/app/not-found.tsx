import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="grain flex min-h-[80vh] items-center bg-ink pt-24 text-paper">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-mono text-sm text-volt">404</p>
        <h1 className="font-display mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">Hier weht kein Wind.</h1>
        <p className="mt-5 text-lg text-paper/70">Die Seite existiert nicht (mehr). Vielleicht finden Sie hier, was Sie suchen:</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-volt px-6 py-3.5 font-semibold text-ink">
            Zur Startseite
          </Link>
          <Link href="/wohnwagen" className="rounded-full border border-paper/30 px-6 py-3.5 font-semibold">
            Wohnwagen
          </Link>
          <Link href="/rechner/reichweite" className="rounded-full border border-paper/30 px-6 py-3.5 font-semibold">
            Reichweitenrechner
          </Link>
        </div>
      </div>
    </section>
  );
}
