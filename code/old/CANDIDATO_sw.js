
// sebiblia.github.io/sw.js
const CACHE_NAME = 'sebiblia-data-v1';
//const PROGRESS_THRESHOLD_BYTES = 256 * 1024; // Solo reportar progreso en módulos >= 256 KB
const PROGRESS_THRESHOLD_BYTES = 1000 * 1024; // Solo reportar progreso en módulos >= 1M

self.addEventListener('install', () => {
	console.log('[SW] installed, scope:', self.registration.scope);
	self.skipWaiting();
});

self.addEventListener('activate', (event) => {
	console.log('[SW] activated, scope:', self.registration.scope);
	event.waitUntil(
		caches.keys().then((keys) =>
			Promise.all(
				keys
					.filter((key) => key !== CACHE_NAME)
					.map((key) => caches.delete(key))
			)
		).then(() => self.clients.claim())
	);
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
		return fetchWithProgress(event, request, cache);
	})());
});

async function fetchWithProgress(event, request, cache) {
	const response = await fetch(request);
	if (!response.ok || !response.body) return response;

	const total = Number(response.headers.get('content-length')) || 0;
	const shouldTrackProgress = total === 0 || total >= PROGRESS_THRESHOLD_BYTES;

	// Si el archivo es pequeño, guardar y responder directo sin overhead de stream
	if (!shouldTrackProgress) {
		event.waitUntil(
			cache.put(request, response.clone()).catch((err) => {
				console.warn('[SW] cache.put failed:', err);
			})
		);
		return response;
	}

	const [forCache, forClient] = response.body.tee();

	// Guardar en caché en segundo plano sin bloquear la entrega al cliente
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
	let lastEmitTime = 0;

	const stream = new ReadableStream({
		async pull(controller) {
			try {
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

				if(client){
					const now = performance.now();
					const percent = total ? Math.floor((loaded / total) * 100) : -1;
					const shouldEmit =
						percent === -1
							? now - lastEmitTime >= 150
							: percent !== lastPercent && (now - lastEmitTime >= 100 || percent === 100);

					if (shouldEmit) {
						lastPercent = percent;
						lastEmitTime = now;
						client.postMessage({
							type: 'SW_PROGRESS',
							url: request.url,
							loaded,
							total,
							done: false,
						});
					}
				}
			} catch (err) {
				controller.error(err);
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

/*
hacer
const response = await fetch(request, { cache: 'reload' });
para el archivo referencia SIEMPRE dentro del
	event.respondWith((async () => {
*/

async function calc_hash(url, cacheName, algorithm = 'SHA-256') {
	const cache = cacheName
		? await caches.open(cacheName)
		: caches;

	const response = await cache.match(url);
	if(! response){
		console.log(`[SW] calc_hash. (! response): ${url}`);
		return null;
	}

	// Ojo: respuestas opacas (CORS sin cabeceras) no exponen bytes legibles
	if(response.type === 'opaque'){
		console.log(`[SW] calc_hash. (response.type === 'opaque'): ${url}`);
		return null;
	}

	// Usa clone() si vas a devolver o reutilizar este Response en otro lado
	const buffer = await response.clone().arrayBuffer();
	const digest = await crypto.subtle.digest(algorithm, buffer);

	return [...new Uint8Array(digest)]
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
}
