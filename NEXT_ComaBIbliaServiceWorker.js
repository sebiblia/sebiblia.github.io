
import { all_cached, CACHE_NAME, } from './sw_data/SW_MODULE.js';

//const PROGRESS_THRESHOLD_BYTES = 256 * 1024; // Solo reportar progreso en módulos >= 256 KB
const PROGRESS_THRESHOLD_BYTES = 1000 * 1024; // Solo reportar progreso en módulos >= 1M

const DEBUG_HITS = false;

/*
Asumiendo que:
1. all_cached es un objeto js donde todo key es un path_relativo a este SW y cada contenido es el hash del path_relativo
2. este SW esta en la raiz del dominio.
3. en all_cached solo hay archivos con:
	const exts = ['.js', '.json', '.wasm', '.jsm', '.html', '.htm', '.css', '.png', '.jpg', '.webp', '.gif', '.ttf', ];
	const dirs = ['data', 'code', 'fonts', 'img', 'en', 'es', ];
extensiones en ext y solo en los subdirectorios en dirs (nada de sw_data).
*/

self.addEventListener('install', () => {
	console.log('[SW] install', self.registration.scope);
});

self.addEventListener('activate', (event) => {
	console.log('[SW] activate', self.registration.scope);
	event.waitUntil(self.clients.claim());
});

function to_rel_pth(url, scope = self.registration.scope) {
	const scopePath = new URL(scope).pathname.replace(/\/?$/, '/');
	const pth = url.pathname.startsWith(scopePath)
		? url.pathname.slice(scopePath.length)
		: url.pathname.replace(/^\//, '');
	return pth;
}

function to_href(pth) {
	return new URL(pth, self.registration.scope).href;
}

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if(request.method !== 'GET'){ return; }

	const url = new URL(request.url);
	if(url.origin !== self.location.origin){ return; }

	const pth = to_rel_pth(url);
	if(all_cached == null){
		console.error(`[SW] addEventListener fetch. (all_cached == null)`);
		return;
	}
	if(all_cached[pth] == null){
		console.log(`[SW] NOT REGISTERED FILE: ${pth}`);
		return;
	}

	event.respondWith((async () => {
		const cache = await caches.open(CACHE_NAME);
		const cached = await cache.match(pth);
		if(cached){
			if(DEBUG_HITS){ console.log('[SW] HIT:', pth); }
			return cached;
		}

		if(DEBUG_HITS){ console.log('[SW] MISS -> FETCH:', pth); }
		const respo = fetch_with_progress(event, request, pth, cache);
		return respo;
	})());
});

async function fetch_with_progress(event, request, pth, cache) {
	const response = await fetch(request);
	if(! response.ok || ! response.body){
		console.error(`[SW] (! response.ok || ! response.body) with ${pth}`);
		return response;
	}
	const [forCache, forClient] = response.body.tee();

	const putPromise = cache.put(to_href(pth), new Response(forCache, get_dated_meta(response)))
		.catch((err) => console.error('[SW] cache.put failed:', err));

	event.waitUntil(putPromise);

	const total = Number(response.headers.get('content-length')) || 0;
	const with_pbar = (total === 0) || (total >= PROGRESS_THRESHOLD_BYTES);

	if(! with_pbar){
		const fast_resp = new Response(forClient, clone_meta(response));
		console.log(`[SW] SMALL FETCH OK for ${pth}`);
		return fast_resp;
	}

	const client = event.clientId ? await self.clients.get(event.clientId) : null;
	const reader = forClient.getReader();
	let loaded = 0;
	let lastPercent = -1;
	let lastEmitTime = 0;

	const stream = new ReadableStream({
		async pull(controller) {
			try {
				const { done, value } = await reader.read();
				if(done){
					if(client){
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
						(percent === -1)
							? ((now - lastEmitTime) >= 150)
							: (percent !== lastPercent) && (((now - lastEmitTime) >= 100) || (percent === 100));

					if(shouldEmit){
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
			} catch(err){
				controller.error(err);
			}
		},
		cancel(reason) {
			reader.cancel(reason);
		},
	});

	const s_resp = new Response(stream, clone_meta(response));
	return s_resp;
}

function get_dated_meta(response){
	const headers = new Headers(response.headers);
	headers.set("sw_cached_at", new Date().toISOString());

	const dated_meta = {
		status: response.status,
		statusText: response.statusText,
		headers,
	};
	return dated_meta;
}

function clone_meta(response){
	const clo_meta = {
		status: response.status,
		statusText: response.statusText,
		headers: new Headers(response.headers),
	};
	return clo_meta;
}

