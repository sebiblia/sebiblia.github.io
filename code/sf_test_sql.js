
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const initSqlJs = require("./sql/sql-wasm.js");

async function main_sql_command() {
	if (process.argv.length < 4) {
		console.log(`Usage: node ${process.argv[1]} <sqlite_file> <sql_command>`);
		process.exit(1);
	}

	const sqlite_file = process.argv[2];
	const sql_command = process.argv[3];

	const wasmBinary = await readFile(new URL("./sql/sql-wasm.wasm", import.meta.url));
	const SQL = await initSqlJs({ wasmBinary });

	const fileBytes = await readFile(sqlite_file);
	const db = new SQL.Database(fileBytes);

	try {
		const stmt = db.prepare(sql_command);
		const rows = [];
		while (stmt.step()) {
			rows.push(stmt.getAsObject());
		}
		stmt.free();

		console.log(rows);
	} finally {
		db.close();
	}
}

main_sql_command();


