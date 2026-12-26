
import { sw_json_fnam, all_cached, CACHE_NAME, } from './sw_data/SW_MODULE.js';

//const PROGRESS_THRESHOLD_BYTES = 256 * 1024; // Solo reportar progreso en módulos >= 256 KB
const PROGRESS_THRESHOLD_BYTES = 1000 * 1024; // Solo reportar progreso en módulos >= 1M

const DEBUG_PURGE = true;
const DEBUG_HITS = true;
const DEBUG_ALWAYS_FETCH = true;

/*
Asumiendo que:
1. all_cached es un objeto js donde todo key es un path_relativo a este SW y cada contenido es el hash del path_relativo
2. este SW esta en la raiz del dominio.
3. sw_json_fnam es el nombre en sw_data de un archivo que contiene las mismas llaves (paths relativos a la raiz) y el hash de cada archivo
4. en all_cached solo hay archivos con:
	const exts = ['.js', '.json', '.wasm', '.jsm', '.html', '.htm', '.css', '.png', '.jpg', '.webp', '.gif', '.ttf', ];
	const dirs = ['data', 'code', 'fonts', 'img', 'en', 'es', ];
extensiones en ext y solo en los subdirectorios en dirs (nada de sw_data).
*/

function to_href(pth) {
	return new URL(pth, self.registration.scope).href;
}

function check_hash(pth, manifest, current){
	if(! manifest || ! current){ return true; }
	const prevHash = manifest[pth];
	const nextHash = current[pth];
	if((prevHash == null) || (nextHash == null)){ return true; }

	const not_eq = (prevHash !== nextHash);
	if(DEBUG_PURGE){
		if(not_eq){
			console.log(`check_hash. (prevHash !== nextHash) for ${pth} checking:\n${prevHash} with\n${nextHash}`);
		} else {
			console.log(`check_hash. OK for ${pth}`);
		}
	}
	return not_eq;
}

function to_rel_pth(rawUrl, scope = self.registration.scope) {
	const url = new URL(rawUrl, scope);
	const scopePath = new URL(scope).pathname.replace(/\/?$/, '/');
	const pth = url.pathname.startsWith(scopePath)
		? url.pathname.slice(scopePath.length)
		: url.pathname.replace(/^\//, '');
	return pth;
}

async function calc_hash(rel_pth, cache, algorithm = 'SHA-256') {
	const response = await cache.match(rel_pth);
	if(! response){
		console.log(`[SW] calc_hash. (! response): ${rel_pth}`);
		return null;
	}

	if(response.type === 'opaque'){
		console.log(`[SW] calc_hash. (response.type === 'opaque'): ${rel_pth}`);
		return null;
	}

	const buffer = await response.arrayBuffer();
	const digest = await crypto.subtle.digest(algorithm, buffer);

	const pth_hash = [...new Uint8Array(digest)]
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');

	return pth_hash;
}

async function recalc_manifest(cache, requests){
	console.log('[SW] recalc_manifest.');
	const manif = {};
	for(const req of requests){
		const pth = to_rel_pth(req.url);
		const hh = await calc_hash(pth, cache);
		if(hh != null){
			manif[pth] = hh;
			console.log(`[SW] recalc_manifest. ADDING ${pth}:${hh}`);
		}
	}
	return manif;
}

async function read_cached_json(pth, cache) {
	try {
		const cached = await cache.match(pth);
		if(! cached){
			return null;
		}

		return await cached.json();
	} catch (err) {
		console.warn('[SW] JSON inválido en caché:', pth, err);
	}
	return null;
}

self.addEventListener('activate', (event) => {
	console.log('[SW] activated, scope:', self.registration.scope);

	event.waitUntil((async () => {
		// 1. Limpia cachés antiguas por nombre (conserva CACHE_NAME)
		const cacheNames = await caches.keys();
		await Promise.all(
			cacheNames
				.filter((name) => name !== CACHE_NAME)
				.map((name) => caches.delete(name))
		);

		const cache = await caches.open(CACHE_NAME);
		const requests = await cache.keys();

		let manif = await read_cached_json(sw_json_fnam, cache);

		if(manif == null){
			manif = await recalc_manifest(cache, requests);
		}

		const deletions = [];

		for(const req of requests){
			const pth = to_rel_pth(req.url);
			if(pth === sw_json_fnam){
				continue;
			}

			if(check_hash(pth, manif, all_cached)){
				deletions.push(cache.delete(req));
			}
		}

		await Promise.all(deletions);

		await cache.put(
			to_href(sw_json_fnam),
			new Response(JSON.stringify(all_cached), {
				headers: { 'Content-Type': 'application/json' },
			})
		);

		await self.clients.claim();
	})());
});

self.addEventListener('install', () => {
	console.log('[SW] installed, scope:', self.registration.scope);
	self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if(request.method !== 'GET'){ return; }

	const url = new URL(request.url);
	if(url.origin !== self.location.origin){ return; }

	const pth = to_rel_pth(request.url);
	if(all_cached == null){
		console.error(`[SW] addEventListener fetch. (all_cached == null)`);
		return;
	}
	if((all_cached[pth] == null) && (pth != sw_json_fnam)){
		if(DEBUG_HITS){ console.log(`[SW] NOT REGISTERED FILE: ${pth}`); }
		return;
	}

	event.respondWith((async () => {
		const cache = await caches.open(CACHE_NAME);
		const cached = await cache.match(pth);
		if(cached){
			if(pth == sw_json_fnam){
				return cached;
			}
			if(DEBUG_HITS){ console.log('[SW] HIT:', pth); }
			if(! DEBUG_ALWAYS_FETCH){
				return cached;
			} else {
				console.log('[SW] DEBUG_ALWAYS_FETCH:', pth);
			}
		}

		if(DEBUG_HITS){ console.log('[SW] MISS -> FETCH:', pth); }
		return fetch_with_progress(event, request, pth, cache);
	})());
});

async function fetch_with_progress(event, request, pth, cache) {
	const response = await fetch(request);
	if (!response.ok || !response.body) return response;

	const total = Number(response.headers.get('content-length')) || 0;
	const shouldTrackProgress = total === 0 || total >= PROGRESS_THRESHOLD_BYTES;

	// Si el archivo es pequeño, guardar y responder directo sin overhead de stream
	if (!shouldTrackProgress) {
		event.waitUntil(
			cache.put(to_href(pth), response.clone()).catch((err) => {
				console.warn('[SW] cache.put failed:', err);
			})
		);
		return response;
	}

	const [forCache, forClient] = response.body.tee();

	// Guardar en caché en segundo plano sin bloquear la entrega al cliente
	event.waitUntil(
		cache.put(
			to_href(pth),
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
function is_form__origin(rawUrl) {
	return new URL(rawUrl, self.registration.scope).origin === self.location.origin;
}

function to_norm_key(entry, scope = self.registration.scope) {
	const url1 = new URL(entry, scope);
	// Si quieres blindarte también contra orígenes distintos, incluye u.origin
	return url1.pathname;
}

// Uso interno (por ejemplo, para tu manifiesto de revisión)
const revision = await getCachedJson('/data/revision.json');
if (revision?.revisionDate) {
	// usar revision.revisionDate dentro del SW
}

hacer
const response = await fetch(request, { cache: 'reload' });
para el archivo referencia SIEMPRE dentro del
	event.respondWith((async () => {
*/

