// code/sf_search_mgr.js
export async function start_srch_mgr(lang) {
	register_sw(); // No bloquees el arranque de la app esperando el registro
	// resto de tu inicialización...
}

async function register_sw() {
	if (!('serviceWorker' in navigator)) return;

	try {
		// Resuelve relativo al archivo actual (code/sf_search_mgr.js) -> ../sw.js
		const swUrl = new URL('../sw.js', import.meta.url);
		const reg = await navigator.serviceWorker.register(swUrl.href);
		add_dbg_log(`SW registrado: ${reg.scope}`);
	} catch (err) {
		add_dbg_log(`Error registrando SW: ${err}`);
	}
}



// code/sf_search_mgr.js
export async function register_sw() {
	if (!('serviceWorker' in navigator)) return;

	try {
		// Si sf_search_mgr.js está en code/, ../../sw.js apunta a la raíz del repo
		const swUrl = new URL('../../sw.js', import.meta.url);
		const reg = await navigator.serviceWorker.register(swUrl.href, {
			scope: '../', // Opcional: en tu caso la raíz del sitio/repo
		});
		add_dbg_log(`SW scope: ${reg.scope}`);
	} catch (err) {
		add_dbg_log(`Error SW: ${err}`);
	}
}

// ============================================================================================================

// code/sf_search_mgr.js
const progressListeners = new Map(); // url -> (ratio) => void

navigator.serviceWorker?.addEventListener('message', (event) => {
	const msg = event.data;
	if (msg?.type !== 'SW_PROGRESS') return;
	const cb = progressListeners.get(msg.url);
	if (!cb) return;
	const ratio = msg.total > 0 ? Math.min(0.9, msg.loaded / msg.total) : 0.5;
	cb(ratio);
});

async function import_file(bib_fl, fl_id) {
	const pbar = !gvar.as_local ? document.getElementById(id_ui_loading) : null;
	const absUrl = new URL(bib_fl, window.location.href).href;

	await start_loading(bib_fl, fl_id, true);
	if (pbar) {
		pbar.removeAttribute('value'); // indeterminado si no hay bytes aún
		pbar.value = 0.1;
	}

	if (pbar) {
		progressListeners.set(absUrl, (ratio) => {
			pbar.value = ratio;
		});
	}

	try {
		add_dbg_log('importing file ' + bib_fl);
		await new Promise((r) => requestAnimationFrame(r));

		const resp = await import(bib_fl);
		if (pbar) pbar.value = 1;
		add_dbg_log('FINISHED importing file ' + bib_fl);
		return resp;
	} finally {
		progressListeners.delete(absUrl);
		end_loading();
	}
}


// ================= CON PROGRESS ================================================================

// code/sf_search_mgr.js
const progressByUrl = new Map(); // urlHref -> Set<callback>
let swMessageListenerAttached = false;

function ensureSwProgressListener() {
	if (swMessageListenerAttached) return;
	if (!('serviceWorker' in navigator)) return;

	navigator.serviceWorker.addEventListener('message', (event) => {
		const msg = event.data;
		if (!msg || msg.type !== 'SW_PROGRESS') return;

		const listeners = progressByUrl.get(msg.url);
		if (!listeners) return;

		for (const cb of listeners) {
			cb(msg);
		}
	});

	swMessageListenerAttached = true;
}

function subscribeProgress(bib_fl, cb) {
	ensureSwProgressListener();
	const key = new URL(bib_fl, window.location.href).href;

	let listeners = progressByUrl.get(key);
	if (!listeners) {
		listeners = new Set();
		progressByUrl.set(key, listeners);
	}
	listeners.add(cb);

	return () => {
		listeners.delete(cb);
		if (listeners.size === 0) {
			progressByUrl.delete(key);
		}
	};
}

export async function import_file(bib_fl, fl_id) {
	const pbar = !gvar.as_local ? document.getElementById(id_ui_loading) : null;
	await start_loading(bib_fl, fl_id, true);

	if (pbar) {
		pbar.max = 1;
		pbar.value = 0.05;
	}

	const unsubscribe = subscribeProgress(bib_fl, ({ loaded, total }) => {
		if (!pbar) return;
		if (total > 0) {
			// Deja el último tramo (0.9 -> 1.0) para cuando termine import() y evalúe el módulo
			pbar.value = Math.min(0.9, (loaded / total) * 0.9);
		}
	});

	try {
		add_dbg_log('importing file ' + bib_fl);
		await new Promise((r) => requestAnimationFrame(r));

		const resp = await import(bib_fl);

		if (pbar) pbar.value = 1;
		add_dbg_log('FINISHED importing file ' + bib_fl);
		return resp;
	} finally {
		unsubscribe();
		end_loading();
	}
}

// =============================================================================================================0

const CACHE_NAME = 'comabiblia-data-v1';
const SW_JSON_FNAM = 'manifest.json'; // Pon aquí el mismo valor de sw_json_fnam

async function printSwManifest() {
  const reg = await navigator.serviceWorker.getRegistration();
  const scope = reg?.scope ?? new URL('../', location.href).href;
  const manifestUrl = new URL(SW_JSON_FNAM, scope).href;

  const cache = await caches.open(CACHE_NAME);
  const resp = await cache.match(manifestUrl);

  if (!resp) {
    console.warn('No se encontró en caché:', manifestUrl);
    return null;
  }

  const data = await resp.json();
  console.log('Manifiesto SW:', data);
  return data;
}

await printSwManifest();

