
import { gvar, } from './sf_search_mgr.js';

export function get_sql_js(sqlDir = "./sql") {
	if (gvar.sql_js) return gvar.sql_js;

	gvar.sql_js = new Promise((resolve, reject) => {
		if (typeof globalThis.initSqlJs === "function") {
			resolve(globalThis.initSqlJs);
			return;
		}
		const script = document.createElement("script");
		script.src = `${sqlDir}/sql-wasm.js`;
		script.onload = () => resolve(globalThis.initSqlJs);
		script.onerror = () => reject(new Error("Cannot load sql-wasm.js"));
		document.head.appendChild(script);
	}).then((initSqlJs) =>
		initSqlJs({
			locateFile: (file) => `${sqlDir}/${file}`,
		})
	);

	return gvar.sql_js;
}

export async function onload_sql_select(fnam, fdata) {
	const SQL = await get_sql_js();
	const db = new SQL.Database(new Uint8Array(fdata));

	try {
		const stmt = db.prepare("SELECT * FROM Bible LIMIT 10");
		const rows = [];

		while (stmt.step()) {
			rows.push(stmt.getAsObject());
		}
		stmt.free();

		console.log(`Cargado ${fnam}:`, rows);
		return rows;
	} finally {
		db.close();
	}
}
