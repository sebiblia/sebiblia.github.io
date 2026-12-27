
self.addEventListener('install', () => {
	console.log('[SW] install', self.registration.scope);
});

self.addEventListener('activate', (event) => {
	console.log('[SW] activate', self.registration.scope);
	event.waitUntil(self.clients.claim());
});

