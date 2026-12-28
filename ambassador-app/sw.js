/* 폰에서 알림을 띄우는 부분 (sw.js). 신호가 오면 서버에서 글을 받아 보인다 */
const API = 'https://script.google.com/macros/s/AKfycbzizQ9Uxx9hsPin2fIWQOWbu84PaTwdZitFdj04EoOlnAzjoXahw89Iz6VTth2q79jk/exec';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const wait = ms => new Promise(r => setTimeout(r, ms));
async function notes() {
  const s = await self.registration.pushManager.getSubscription(); if (!s) return [];
  for (let i = 0; i < 3; i++) { try { const j = await (await fetch(API, { method: 'POST', body: JSON.stringify({ a: 'p.note', ep: s.endpoint }) })).json(); if (j.ok) return j.notes; } catch (e) {} await wait(1500 + Math.random() * 2500); }
  return [];
}
self.addEventListener('push', e => e.waitUntil((async () => {
  const l = await notes(), o = { icon: 'assets/icon-192.png', badge: 'assets/mark-192.png', lang: 'ko' };
  if (!l.length) return self.registration.showNotification('무탄 엠버서더', { ...o, body: '새 소식이 있습니다. 눌러서 확인해 주세요', tag: 'new' });
  for (const n of l) await self.registration.showNotification(n.t, { ...o, body: n.b, tag: n.id });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => { const u = new URL('./', self.registration.scope).href; for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) if (c.url.startsWith(u) && !/#(store|team)/.test(c.url)) return c.focus(); return self.clients.openWindow(u); })()); });
