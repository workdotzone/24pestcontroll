// Tell Bing, Yandex, Seznam, Naver… (and through Bing, ChatGPT search and Copilot) about every page in the live sitemap.
// Run after a deploy that adds or changes pages:  npm run indexnow
// Optional: npm run indexnow -- https://24pestcontrol.com/pest-control-andheri  (submit only these URLs)
//
// The key below is public by design: IndexNow verifies it by fetching /<key>.txt from the site.
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://24pestcontrol.com";
const KEY = "b58771cf82f3c54d47b9242588da6b81";

async function sitemapUrls(url) {
  const xml = await (await fetch(url)).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  if (!xml.includes("<sitemapindex")) return locs;
  return (await Promise.all(locs.map(sitemapUrls))).flat();
}

const urls = process.argv.length > 2 ? process.argv.slice(2) : await sitemapUrls(`${SITE}/sitemap.xml`);
const host = new URL(SITE).host;
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText} for ${Math.min(10000, urls.length - i)} URLs`);
}
//data seeded
