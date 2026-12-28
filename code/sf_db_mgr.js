
const st_biblias = "biblias";
const st_meta = "meta";

export const DB_NAME = "ComaBibliaDB";
export const DB_VERSION = 1;
export const STORE_NAMES = [st_biblias, st_meta];



export function open_db(db_name = DB_NAME, version = DB_VERSION, stores = STORE_NAMES) {
	return new Promise((resolve, reject) => {
		const req = version !== undefined
			? indexedDB.open(db_name, version)
			: indexedDB.open(db_name);

		req.onupgradeneeded = () => {
			const db = req.result;
			for (const name of stores) {
				if (!db.objectStoreNames.contains(name)) {
					db.createObjectStore(name, { keyPath: "id" });
				}
			}
		};

		req.onsuccess = () => {
			const db = req.result;
			db.onversionchange = () => db.close();
			resolve(db);
		};
		req.onerror = () => reject(req.error);
		req.onblocked = () => reject(new Error("IndexedDB bloqueada por otra pestaña"));
	});
}

export async function write_db_obj(obj_id, obj_data, store_nm = st_biblias) {
	const db = await open_db();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readwrite");
		const store = tx.objectStore(store_nm);

		store.add({
			id: obj_id,
			data: obj_data,
			updated: Date.now(),
		});

		tx.oncomplete = () => {
			db.close();
			resolve();
		};
		tx.onerror = () => {
			db.close();
			reject(tx.error);
		};
		tx.onabort = () => {
			db.close();
			reject(tx.error ?? new Error("Transacción abortada"));
		};
	});
}

export async function update_db_obj(obj_id, obj_data, store_nm = st_biblias) {
	const db = await open_db();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readwrite");
		const store = tx.objectStore(store_nm);

		store.put({
			id: obj_id,
			data: obj_data,
			updated: Date.now(),
		});

		tx.oncomplete = () => {
			db.close();
			resolve();
		};
		tx.onerror = () => {
			db.close();
			reject(tx.error);
		};
		tx.onabort = () => {
			db.close();
			reject(tx.error ?? new Error("Transacción abortada"));
		};
	});
}

export async function read_db_obj(obj_id, store_nm = st_biblias) {
	const db = await open_db();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readonly");
		const store = tx.objectStore(store_nm);
		const req = store.get(obj_id);
		let result = null;

		req.onsuccess = () => {
			result = req.result ?? null;
		};
		req.onerror = () => {
			db.close();
			reject(req.error);
		};
		tx.oncomplete = () => {
			db.close();
			resolve(result);
		};
		tx.onabort = () => {
			db.close();
			reject(tx.error ?? new Error("Transacción abortada"));
		};
	});
}

/*
export async function read_db_obj(obj_id, store_nm = st_biblias) {
	const db = await open_db();
	let closed = false;

	const closeDb = () => {
		if (!closed) {
			closed = true;
			try {
				db.close();
			} catch {
				// ignorar si ya estaba cerrada
			}
		}
	};

	try {
		return await new Promise((resolve, reject) => {
			let settled = false;
			const finishResolve = (val) => {
				if (!settled) {
					settled = true;
					closeDb();
					resolve(val);
				}
			};
			const finishReject = (err) => {
				if (!settled) {
					settled = true;
					closeDb();
					reject(err);
				}
			};

			const tx = db.transaction(store_nm, "readonly");
			const store = tx.objectStore(store_nm);
			const req = store.get(obj_id);
			let result = null;

			req.onsuccess = () => {
				result = req.result ?? null;
			};
			req.onerror = () => {
				finishReject(req.error ?? new Error("Error en petición IndexedDB"));
			};
			tx.onerror = () => {
				finishReject(tx.error ?? new Error("Error en transacción IndexedDB"));
			};
			tx.onabort = () => {
				finishReject(tx.error ?? new Error("Transacción abortada"));
			};
			tx.oncomplete = () => {
				finishResolve(result);
			};
		});
	} catch (err) {
		closeDb();
		throw err;
	}
}*/

export async function delete_db_obj(obj_id, store_nm = st_biblias) {
	const db = await open_db();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readwrite");
		const store = tx.objectStore(store_nm);
		store.delete(obj_id);

		tx.oncomplete = () => {
			db.close();
			resolve();
		};
		tx.onerror = () => {
			db.close();
			reject(tx.error);
		};
		tx.onabort = () => {
			db.close();
			reject(tx.error ?? new Error("Transacción abortada"));
		};
	});
}

export async function list_store_ids(store_nm = st_biblias, query = null, count = undefined) {
	const db = await open_db();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readonly");
		const store = tx.objectStore(store_nm);
		const req = count !== undefined ? store.getAllKeys(query, count) : store.getAllKeys(query);

		let keys = [];

		req.onsuccess = () => {
			keys = req.result;
		};
		req.onerror = () => {
			reject(req.error);
		};
		tx.oncomplete = () => {
			db.close();
			resolve(keys);
		};
		tx.onerror = () => {
			db.close();
			reject(tx.error);
		};
		tx.onabort = () => {
			db.close();
			reject(tx.error ?? new Error("Transacción abortada"));
		};
	});
}

export async function list_db_stores(db_name = DB_NAME, version = DB_VERSION) {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(db_name, version);

		req.onsuccess = () => {
			const db = req.result;
			const stores = Array.from(db.objectStoreNames);
			db.close();
			resolve(stores);
		};
		req.onerror = () => reject(req.error);
		req.onblocked = () => reject(new Error("IndexedDB bloqueada por otra pestaña"));
	});
}

export async function list_dbs_and_versions() {
	if (typeof indexedDB.databases !== "function") {
		return null; // No soportado en este navegador
	}
	return await indexedDB.databases(); // [{ name: "...", version: 1 }, ...]
}


// Uso:
//const stores = await list_db_stores(); // p.ej. ["biblias", "meta"]
// Uso:
//const ids = await list_store_ids("biblias"); // ["wlc", "byz", "rva", ...]
// Uso:
//await delete_db_obj("biblias", "rva");
