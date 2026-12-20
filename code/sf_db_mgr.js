
import { gvar, } from './sf_search_mgr.js';

const DB_NAME = "ComaBiblia_DB";
const DB_VERSION = 1;

function open_db(store_nm) {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, DB_VERSION);

		req.onupgradeneeded = () => {
			const db = req.result;
			if(! db.objectStoreNames.contains(store_nm)){
				db.createObjectStore(store_nm, { keyPath: "id" });
			}
		};

		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

export async function write_db_obj(store_nm, obj_id, obj_data, meta = {}) {
	const db = await open_db(store_nm);

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readwrite");
		const store = tx.objectStore(store_nm);

		store.put({
			obj_id,
			data: obj_data,
			updatedAt: Date.now(),
			...meta,
		});

		tx.oncomplete = () => {
			db.close();
			resolve();
		};
		tx.onerror = () => {
			db.close();
			reject(tx.error);
		};
	});
}

export async function read_db_obj(store_nm, obj_id) {
	const db = await open_db(store_nm);

	return new Promise((resolve, reject) => {
		const tx = db.transaction(store_nm, "readonly");
		const store = tx.objectStore(store_nm);
		const req = store.get(obj_id);

		req.onsuccess = () => {
			db.close();
			resolve(req.result ?? null);
		};
		req.onerror = () => {
			db.close();
			reject(req.error);
		};
	});
}

