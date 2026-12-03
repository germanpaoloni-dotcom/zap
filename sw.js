// La app se mudó a https://zaprunners.github.io/. Este archivo borra la versión vieja guardada en el celu.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate('https://zaprunners.github.io/'))));
});
