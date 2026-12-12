// Incrementare VERSION quando si pubblica una nuova versione del sito.
const VERSION = '6';
const ROOT = new URL(self.registration.scope);
const PREFIX = `b612-pwa:${ROOT.pathname}:`;
const CACHE = PREFIX + VERSION;
const url = path => new URL(path, ROOT).href;
const staticFiles = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable.png', 'icons/apple-touch-icon.png', 'assets/wonder-hat.png'];
const files = ['texts', 'config', 'core', 'minigames', 'planetarium', 'app', 'database', 'achievements'];
function isAppScript(u) {
  return u.origin === ROOT.origin && files.some(name => u.pathname === new URL(`js/${name}.js`, ROOT).pathname);
}
function isSDK(u) {
  return u.origin === 'https://www.gstatic.com' && /^\/firebasejs\/[\d.]+\/[\w.-]+\.js$/.test(u.pathname);
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const page = await fetch(url('index.html'), {cache:'reload'});
    if (!page.ok) throw new Error('B612: index non disponibile');
    const html = await page.clone().text();
    const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(m => new URL(m[1], ROOT)).filter(isAppScript);
    await cache.put(url('index.html'), page);
    await cache.addAll([...staticFiles.map(url), ...scripts.map(u => new Request(u.href, {cache:'reload'}))]);
    // Il modulo Firebase è caricato dinamicamente dal planetario.
    const planet = scripts.find(u => u.pathname.endsWith('/planetarium.js'));
    if (planet) {
      const source = await (await cache.match(planet.href)).text();
      const match = source.match(/import\(\s*['"](\.\/database\.js[^'"]*)['"]\s*\)/);
      if (match) await cache.add(new Request(new URL(match[1], planet).href, {cache:'reload'}));
    }
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  const navigation = req.mode === 'navigate' && u.origin === ROOT.origin && (u.pathname === ROOT.pathname || u.pathname === new URL('index.html', ROOT).pathname);
  const asset = staticFiles.some(path => u.href === url(path));
  const sdk = isSDK(u);
  if (!navigation && !asset && !sdk && !isAppScript(u)) return;
  // Network-first: gli aggiornamenti online hanno la precedenza.
  // Non vengono intercettate richieste Auth o Realtime Database.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = navigation ? url('index.html') : req;
    try {
      const response = await fetch(req, {cache:'no-cache'});
      if (response.ok && response.type !== 'opaque') await cache.put(key, response.clone());
      if (!response.ok && response.status >= 500) return (await cache.match(key)) || response;
      return response;
    } catch (error) {
      const saved = await cache.match(key);
      if (saved) return saved;
      if (navigation) return new Response('B-612 non è ancora disponibile offline. Riconnettiti a Internet.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      throw error;
    }
  })());
});
