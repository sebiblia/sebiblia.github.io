

// sw.js
const CACHE_NAME = 'bib-data-v1';

self.addEventListener('install', () => {
	console.log('[SW] install', self.registration.scope);
});

self.addEventListener('activate', (event) => {
	console.log('[SW] activate', self.registration.scope);
	event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET') return;

	const url = new URL(request.url);
	const dataPrefix = new URL('./data/', self.registration.scope).pathname;
	if (!url.pathname.startsWith(dataPrefix)) return;

	event.respondWith((async () => {
		const cache = await caches.open(CACHE_NAME);
		const cached = await cache.match(request);

		if (cached) {
			console.log('[SW] CACHE HIT:', url.pathname);
			return cached;
		}

		console.log('[SW] CACHE MISS -> FETCH:', url.pathname);
		const response = await fetch(request);
		if (response.ok) {
			cache.put(request, response.clone());
		}
		return response;
	})());
});

// =============================================================================================================================



// sebiblia.github.io/sw.js
const CACHE_NAME = 'sebiblia-data-v1';

self.addEventListener('install', () => {
	console.log('[SW] installed, scope:', self.registration.scope);
	self.skipWaiting();
});

self.addEventListener('activate', (event) => {
	console.log('[SW] activated, scope:', self.registration.scope);
	event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET') return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;

	// Veeduría enfocada en módulos/datos de /data/ (y wasm si aplica)
	const isDataModule = url.pathname.includes('/data/') && url.pathname.endsWith('.js');
	if (!isDataModule) return;

	event.respondWith((async () => {
		const cache = await caches.open(CACHE_NAME);
		const cached = await cache.match(request);
		if (cached) {
			console.log('[SW] HIT:', url.pathname);
			return cached;
		}

		console.log('[SW] MISS -> FETCH:', url.pathname);
		const response = await fetch(request);
		if (response.ok) {
			await cache.put(request, response.clone());
		}
		return response;
	})());
});


/// ==========================================================================================================


// sw.js (dentro del fetch handler cuando hay MISS)
async function fetchWithProgress(event, request, cache) {
	const response = await fetch(request);
	if (!response.ok || !response.body) return response;

	const total = Number(response.headers.get('content-length')) || 0;
	const [forCache, forStream] = response.clone().body.tee();
	await cache.put(request, new Response(forCache, {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers,
	}));

	const client = event.clientId ? await self.clients.get(event.clientId) : null;
	const reader = forStream.getReader();
	const chunks = [];
	let loaded = 0;

	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		chunks.push(value);
		loaded += value.length;
		if (client) {
			client.postMessage({
				type: 'SW_PROGRESS',
				url: request.url,
				loaded,
				total,
			});
		}
	}

	return new Response(new Blob(chunks), {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers,
	});
}


// 	const rdr = resp.body.getReader();

//==================================================================================================================
//==================================================================================================================


async function fetchWithProgress(event, request, cache) {
	const response = await fetch(request);
	if (!response.ok || !response.body) return response;

	const total = Number(response.headers.get('content-length')) || 0;
	const [forCache, forClient] = response.body.tee();

	// Guardar en caché en segundo plano sin retrasar la respuesta al cliente
	event.waitUntil(
		cache.put(
			request,
			new Response(forCache, {
				status: response.status,
				statusText: response.statusText,
				headers: response.headers,
			})
		).catch((err) => console.warn('[SW] cache.put failed:', err))
	);

	const client = event.clientId ? await self.clients.get(event.clientId) : null;
	const reader = forClient.getReader();
	let loaded = 0;
	let lastPercent = -1;

	const stream = new ReadableStream({
		async pull(controller) {
			const { done, value } = await reader.read();
			if (done) {
				if (client) {
					client.postMessage({
						type: 'SW_PROGRESS',
						url: request.url,
						loaded,
						total: total || loaded,
						done: true,
					});
				}
				controller.close();
				return;
			}

			loaded += value.length;
			controller.enqueue(value);

			if (client) {
				const percent = total ? Math.floor((loaded / total) * 100) : -1;
				if (percent === -1 || percent !== lastPercent) {
					lastPercent = percent;
					client.postMessage({
						type: 'SW_PROGRESS',
						url: request.url,
						loaded,
						total,
						done: false,
					});
				}
			}
		},
		cancel(reason) {
			reader.cancel(reason);
		},
	});

	return new Response(stream, {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers,
	});
}


