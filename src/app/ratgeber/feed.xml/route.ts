import { ARTIKEL } from "@/lib/ratgeber";
import { SITE_NAME, SITE_URL, STAND } from "@/lib/site";
export const dynamic = "force-static";
const x = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function GET() {
  const t = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${SITE_NAME} Ratgeber</title><link>${SITE_URL}/ratgeber</link><description>E-Auto, Wohnwagen und V2L: neue und überarbeitete Ratgeber</description><language>de-DE</language>
<atom:link href="${SITE_URL}/ratgeber/feed.xml" rel="self" type="application/rss+xml"/>
${ARTIKEL.map((a) => `<item><title>${x(a.titel)}</title><link>${SITE_URL}/ratgeber/${a.slug}</link><guid>${SITE_URL}/ratgeber/${a.slug}</guid><pubDate>${new Date(a.stand ?? STAND).toUTCString()}</pubDate><category>${x(a.thema)}</category><description>${x(a.kurzantwort)}</description></item>`).join("\n")}
</channel></rss>`;
  return new Response(t, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
