

const DB_NAME = "comabiblia_privado";
const DB_VERSION = 1;
const STORE_NAME = "biblias";

function abrirDB() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, DB_VERSION);

		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) {
				db.createObjectStore(STORE_NAME, { keyPath: "id" });
			}
		};

		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

export async function guardarBibliaLocal(id, bibliaData, meta = {}) {
	const db = await abrirDB();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, "readwrite");
		const store = tx.objectStore(STORE_NAME);

		store.put({
			id,
			data: bibliaData,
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

export async function leerBibliaLocal(id) {
	const db = await abrirDB();

	return new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, "readonly");
		const store = tx.objectStore(STORE_NAME);
		const req = store.get(id);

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


// ==========================================================================================================================================


function read_local_file(dv_chooser, onload_fn, is_bin = false) {
	dv_chooser.classList.add("grid_read_local_file");
	dv_chooser.innerHTML = "";

	const inp_box = document.createElement("input");
	inp_box.type = "file";
	inp_box.accept = is_bin ? ".sqlite,.sqlite3,.db,application/x-sqlite3" : ".json,.txt,application/json";
	inp_box.classList.add("font_input_local_file");
	dv_chooser.appendChild(inp_box);

	let to_load = null;
	inp_box.addEventListener("change", function () {
		to_load = this.files && this.files[0] ? this.files[0] : null;
	});

	const dv_load = document.createElement("div");
	dv_load.innerHTML = gvar.all_msg.load_button;
	dv_load.classList.add("is_block", "big_item", "is_button");
	dv_chooser.appendChild(dv_load);

	dv_load.addEventListener("click", function () {
		if (gvar != null && gvar.skip_click) { return; }
		if (!to_load) { return; }

		const fnam = to_load.name;
		console.log("READING_local_file=" + fnam);

		const rdr = new FileReader();
		rdr.onload = async function (ev) {
			try {
				const fdata = ev.target.result; // string en texto, ArrayBuffer en binario
				await onload_fn(fnam, fdata);
				dv_chooser.remove();
			} catch (err) {
				console.error(`CANNOT READ_local_file=${fnam} ` + err);
			}
		};

		if (is_bin) {
			rdr.readAsArrayBuffer(to_load);
		} else {
			rdr.readAsText(to_load);
		}
	});
}

// ==========================================================================================================================================

import initSqlJs from "sql.js"; // o ruta local / ESM build

const SQL = await initSqlJs({
	locateFile: (file) => `/assets/sql-wasm/${file}`, // sirve el .wasm desde tu propio origen
});

read_local_file(
	dvChooser,
	(fnam, fdata) => {
		const bytes = new Uint8Array(fdata);
		const db = new SQL.Database(bytes);

		const stmt = db.prepare("SELECT book, chapter, verse, text FROM verses WHERE book = :book");
		const rows = [];
		stmt.bind({ ":book": "GEN" });
		while (stmt.step()) {
			rows.push(stmt.getAsObject());
		}
		stmt.free();

		console.log(`Cargada ${fnam}, filas:`, rows.length);
		// Si quieres guardarla en IndexedDB para no reabrir el archivo:
		// await guardarBibliaLocal(fnam, bytes); // guarda Uint8Array/ArrayBuffer
	},
	true // is_bin = true
);


