// Lets ARCHIDEIA open without internet. Students' notes and scores are not kept here: they stay in localStorage.
// The app opens from the saved copy straight away, then quietly saves the newest version for the next visit.
// Add every new lesson file and picture to FILES. Videos always need internet.
const CACHE = "archideia-1";
const FILES = ["./", "videos.js", "lessons/quadratics.js", "lessons/quadratics.jpg", "lessons/warmups.js", "lessons/maths.js", "lessons/physics.js", "lessons/chemistry.js", "lessons/biology.js", "emblem.jpg", "manifest.webmanifest", "icons/icon-192.png"];
const FONTS = "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=STIX+Two+Text:ital,wght@0,400;0,500;1,400;1,500&display=swap";
const full = p => new URL(p, registration.scope).href;

// Get every file first and save them together, so an old page never meets a new lesson file.
async function refresh() {
  const cache = await caches.open(CACHE);
  const got = await Promise.all(FILES.map(async f => {
    const r = await fetch(full(f), {cache:"no-cache"});
    if (!r.ok) throw new Error(f + " " + r.status);
    return [f, r];
  }));
  const list = await got.find(([f]) => f === "videos.js")[1].clone().text();
  await Promise.all(got.map(([f, r]) => cache.put(full(f), r)));
  // The newest pictures. A missing one does not matter, the app draws its own.
  const pics = [...list.matchAll(/"id":"([\w-]+)"/g)].slice(0, 20).map(m => full(`thumbs/${m[1]}.jpg`));
  await Promise.allSettled(pics.map(async u => { if (!await cache.match(u)) await cache.add(u); }));
}
// The lettering, in the alphabets the app uses.
async function fonts() {
  const cache = await caches.open(CACHE);
  if (await cache.match(FONTS)) return;
  const r = await fetch(FONTS); if (!r.ok) return;
  const css = await r.clone().text();
  const urls = [...css.matchAll(/\/\* (latin|latin-ext|math|symbols) \*\/[^}]*?url\(([^)]+)\)/g)].map(m => m[2]);
  await Promise.all([...new Set(urls)].map(async u => { if (!await cache.match(u)) await cache.add(u); }));
  await cache.put(FONTS, r);
}

self.addEventListener("install", e => e.waitUntil(refresh().then(() => fonts().catch(() => {})).then(() => skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("archideia-") && k !== CACHE) await caches.delete(k);
  await clients.claim();
})()));
self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url); if (q.method !== "GET") return;
  if (q.mode === "navigate") {
    if (u.origin !== location.origin || ![full("./"), full("index.html")].includes(u.origin + u.pathname)) return;
    e.respondWith(caches.match(full("./")).then(r => r || fetch(q)));
    e.waitUntil(refresh().then(fonts).catch(() => {}));
    return;
  }
  const ours = u.origin === location.origin && u.href.startsWith(registration.scope);
  if (!ours && u.hostname !== "fonts.googleapis.com" && u.hostname !== "fonts.gstatic.com") return;
  if (q.headers.has("range")) return;
  e.respondWith(caches.match(q, {ignoreSearch:ours}).then(async hit => {
    if (hit) return hit;
    const r = await fetch(q);
    if (r.ok && (!ours || u.pathname.includes("/thumbs/"))) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(q, copy))); }
    return r;
  }));
});
