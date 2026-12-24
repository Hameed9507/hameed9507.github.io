// لا يحفظ شيئًا: كل طلب يذهب إلى الشبكة كما هو
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.destination==='video'||r.destination==='audio')return;e.respondWith(fetch(r))});
