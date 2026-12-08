#!/usr/bin/env node
/* Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver) which URLs
   changed, so they recrawl them now instead of on their own schedule. Bing
   feeds ChatGPT search and Copilot. Google does NOT use IndexNow.

   npm run indexnow                 -> every URL in the live /sitemap.xml
   npm run indexnow -- <url> <url>  -> only those URLs

   The key file public/91876fc981fce4d165f3b331fe0ef5d8.txt must stay deployed: the engines fetch it to
   confirm the site owns the key. */
const KEY = "91876fc981fce4d165f3b331fe0ef5d8";
const HOST = "wolfs-siding.com";

let urls = process.argv.slice(2);
if (!urls.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`IndexNow: ${Math.min(i + 10000, urls.length)}/${urls.length} URLs -> HTTP ${res.status}`);
}
