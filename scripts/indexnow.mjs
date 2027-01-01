// Meldet alle Seiten an Bing und andere IndexNow-Suchmaschinen. Erst nach dem Start ausführen: npm run indexnow
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aerocaravan.de").replace(/\/$/, ""), KEY = "a5c936b1a2df2ff6e10f9b10f1bc4bab";
const xml = await (await fetch(`${SITE}/sitemap.xml`)).text(), robots = await (await fetch(`${SITE}/robots.txt`)).text();
if (/^Disallow: \/$/m.test(robots)) { console.log("Die Seite ist noch gesperrt. Nichts gemeldet."); process.exit(0); }
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }) });
console.log(r.status, urlList.length, "Seiten gemeldet");
