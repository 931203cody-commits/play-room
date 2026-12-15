/* 這個網站以前是晶幣英雄傳的主畫面 App，現在換成籃壇三國。
   裝過舊 App 的手機會自動抓到這支檔案：把舊遊戲存的快取全部刪掉、取消註冊自己，再重新整理成籃壇三國。
   籃壇三國本身不用離線快取，每次都抓最新版。 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try { for (const k of await caches.keys()) await caches.delete(k); } catch (_) {}
    try { await self.registration.unregister(); } catch (_) {}
    try {
      const list = await self.clients.matchAll({ type: 'window' });
      for (const c of list) { try { c.navigate(c.url); } catch (_) {} }
    } catch (_) {}
  })());
});
