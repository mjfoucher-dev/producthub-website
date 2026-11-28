/* Tells Bing (and the other IndexNow search engines: Yandex, Seznam, Naver, Yep) which pages changed,
   so they recrawl within hours instead of waiting for the sitemap. Google doesn't use IndexNow;
   it reads sitemap.xml on its own.

   Runs from .github/workflows/indexnow.yml after each production deploy on Vercel succeeds, so the
   pages (and the key file) are already live. It reads the live sitemap and sends the pages whose
   lastmod is within the last DAYS days (pages without a lastmod are always sent).

   The key is public by design: the file /809498a28a06b96eae84254e2342ed31.txt on the site proves we own it.
   Run by hand with: node scripts/indexnow.mjs   (add --all to send every page) */

const SITE = "https://producthub.info";
const KEY = "809498a28a06b96eae84254e2342ed31";
const DAYS = 3;

const all = process.argv.includes("--all");
const res = await fetch(`${SITE}/sitemap.xml`);
if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`);
const xml = await res.text();
const since = Date.now() - DAYS * 864e5;
const urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)]
  .filter(([, , lastmod]) => all || !lastmod || new Date(lastmod + "T23:59:59Z").getTime() >= since)
  .map(([, loc]) => loc);

if (!urls.length) { console.log("IndexNow: nothing changed in the last " + DAYS + " days."); process.exit(0); }

const ping = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls })
});
/* 200 = received, 202 = received (key check pending). Anything else is reported but doesn't fail the run. */
console.log(`IndexNow: HTTP ${ping.status} for ${urls.length} URL(s):\n` + urls.join("\n"));
if (![200, 202].includes(ping.status)) console.log(await ping.text());
