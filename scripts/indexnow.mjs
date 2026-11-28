/* Tells Bing (and the other IndexNow search engines: Yandex, Seznam, Naver, Yep) which pages changed,
   so they recrawl within hours instead of waiting for the sitemap. Google doesn't use IndexNow;
   it reads sitemap.xml on its own.

   Runs from .github/workflows/indexnow.yml on each push to main. With --wait it first waits (up to
   10 minutes) for Vercel's production deploy: until the key file is live and the live sitemap
   matches the one this commit builds, so we never ping for pages that aren't up yet. It reads the live sitemap and sends the pages whose
   lastmod is within the last DAYS days (pages without a lastmod are always sent).

   The key is public by design: the file /809498a28a06b96eae84254e2342ed31.txt on the site proves we own it.
   Run by hand with: node scripts/indexnow.mjs   (add --all to send every page) */

const SITE = "https://producthub.info";
const KEY = "809498a28a06b96eae84254e2342ed31";
const DAYS = 3;

const all = process.argv.includes("--all");
const getSitemap = async () => {
  const res = await fetch(`${SITE}/sitemap.xml`, { cache: "no-store" });
  if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`);
  return res.text();
};
const locs = (x) => [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort().join("\n");

if (process.argv.includes("--wait")) {
  /* Build locally to learn which URLs this commit's sitemap lists, then wait for the live one to match. */
  const { execSync } = await import("node:child_process");
  const { readFileSync } = await import("node:fs");
  execSync("node scripts/build.mjs", { stdio: "inherit" });
  const want = locs(readFileSync("dist/sitemap.xml", "utf8"));
  const deadline = Date.now() + 10 * 60e3;
  for (;;) {
    const key = await fetch(`${SITE}/${KEY}.txt`, { cache: "no-store" }).catch(() => null);
    const live = key?.ok ? await getSitemap().catch(() => "") : "";
    if (live && locs(live) === want) break;
    if (Date.now() > deadline) { console.log("IndexNow: deploy not live after 10 minutes; sending what's live now."); break; }
    await new Promise((r) => setTimeout(r, 20e3));
  }
}

const xml = await getSitemap();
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
