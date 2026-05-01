// サービスワーカー：オフラインでも動くようにファイルを保存（キャッシュ）するよ
const CACHE_NAME = 'space-defense-cache-v1';
const urlsToCache = [
  './space_defense.html',
  './manifest.json',
  './アプリアイコン.png'
];

// アプリがインストールされたときに実行されるよ
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // 必要なファイルをキャッシュに保存するよ
      return cache.addAll(urlsToCache);
    })
  );
});

// ファイルを読み込むときに実行されるよ
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // キャッシュがあればそれを使い、なければインターネットから持ってくるよ
      return response || fetch(event.request);
    })
  );
});
