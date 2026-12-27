
//import * as filesys from "node:fs";

import { readdir, stat, } from 'node:fs/promises';
import { extname, join, relative, resolve, dirname, } from 'node:path';

import { createReadStream, writeFileSync, readFileSync, mkdirSync, } from 'node:fs';
import { createHash, } from 'node:crypto';
import { pipeline, } from 'node:stream/promises';

const DEBUG_CALC_HASHES = true;

const THE_CACHE_NAME = 'comabiblia-data-v1';

const WEB_TO_NODE_HASH = {
	'SHA-1': 'sha1',
	'SHA-256': 'sha256',
	'SHA-384': 'sha384',
	'SHA-512': 'sha512',
};

function get_node_algo(algorithm) {
	const key = algorithm.toUpperCase();
	return WEB_TO_NODE_HASH[key] ?? algorithm.replaceAll('-', '').toLowerCase();
}

async function calc_file_hash(filePath, algorithm = 'SHA-512') {
	const hash = createHash(get_node_algo(algorithm));

	await pipeline(
		createReadStream(filePath),
		hash
	);

	const out_hash = hash.digest('hex');

	//if(DEBUG_CALC_HASHES){ console.log(`calc_file_hash. file=${filePath} hash=${out_hash}`); }
	return out_hash;
}

export async function walk_and_run(dir, set_exts, oper_fn){
	if(DEBUG_CALC_HASHES){ console.log(`walk_and_run. dir=${dir}`); }

	const entries = await readdir(dir, { withFileTypes: true });

	for(const entry of entries){
		const sub_pth = join(dir, entry.name);

		if (entry.isDirectory()) {
			await walk_and_run(sub_pth, set_exts, oper_fn);
		} else if (entry.isFile()) {
			const ext = extname(entry.name).toLowerCase();
			if (set_exts.has(ext)) {
				await oper_fn(sub_pth);
			}
		}
	}
}

async function calc_hashes(path, all_hash, all_ext, algo = 'SHA-512'){
	const set_exts = new Set(
		all_ext.map((ext) => (ext.startsWith('.') ? ext.toLowerCase() : `.${ext.toLowerCase()}`))
	);
	const info = await stat(path);

	if(info.isFile()){
		if(set_exts.has(extname(path).toLowerCase())) {
			const hh = await calc_file_hash(path, algo);
			all_hash[path] = hh;
		}

		return obj_ret;
	}

	if(! info.isDirectory()){
		console.log(`${path} is NOT a directory`);
		return all_hash;
	}

	await walk_and_run(path, set_exts, async (ff) => {
		const hh = await calc_file_hash(ff, algo);
		//if(DEBUG_CALC_HASHES){ console.log(`DOING. ff=${ff} hh=${hh}`); }
		all_hash[ff] = hh;
	});

	return all_hash;
}

function write_json_obj(obj, file_name) {
	mkdirSync(dirname(file_name), { recursive: true });
	const json = JSON.stringify(obj, null, 2) + '\n';
	writeFileSync(file_name, json, 'utf8');
	console.log("WROTE_JSON_FILE=" + file_name);
}

function read_json_obj(file_name) {
	const raw = readFileSync(file_name, 'utf8');
	const obj = JSON.parse(raw);
	console.log("READ FILE=" + file_name);
	return obj;
}

function write_sw_module_file(obj, pth, pth_json){
	const obj_out = JSON.stringify(obj, null, "  ");
	const iso_date = new Date(Date.now()).toISOString();

	const file_str = `

export const last_mod = '${iso_date}';

export const CACHE_NAME = '${THE_CACHE_NAME}';

export const sw_json_fnam = '${pth_json}';

export const all_cached = ${obj_out};

`;

	writeFileSync(pth, file_str);
	console.log("WROTE_JS_FILE=" + pth);
}

async function main_update_sw_tree(){
	if (process.argv.length < 3) {
		console.log('Usage: node ' + process.argv[1] + ' <sw_base_dir>');
		process.exit(1);
	}

	const exts = ['.js', '.json', '.wasm', '.jsm', '.html', '.htm', '.css', '.png', '.jpg', '.webp', '.gif', '.ttf', ];
	const dirs = ['data', 'code', 'fonts', 'img', 'en', 'es', ];

	let sw_base_dir = process.argv[2];
	if(sw_base_dir.endsWith('/')){
		sw_base_dir = sw_base_dir.slice(0, -1);
		console.log(`main_update_sw_tree. Using sw_base_dir=${sw_base_dir}`);
	}

	const out_json_file = sw_base_dir + '/sw_data/SW_CACHED_FILES.json';
	const out_js_file = sw_base_dir + '/sw_data/SW_MODULE.js';

	const sub_dirs = dirs.map((dd) => `${sw_base_dir}/${dd}`);
	const all_hash = {};

	for(const sub of sub_dirs){
		await calc_hashes(sub, all_hash, exts);
	}

	const all_ok = {};
	for(const [pth, attr] of Object.entries(all_hash)){
		const rel = relative(sw_base_dir, pth);
		all_ok[rel] = attr;
	}


	if(DEBUG_CALC_HASHES){ console.log(`main_update_sw_tree.`); console.dir(all_ok); }

	write_json_obj(all_ok, out_json_file);

	const rel_json_pth = relative(sw_base_dir, out_json_file);
	write_sw_module_file(all_ok, out_js_file, rel_json_pth);
}

await main_update_sw_tree();

/*
const root = '../../';
const fullPath = '../../dir1/dir2/dir3/file1';

const rel = relative(root, fullPath);
console.log(rel); // 'dir1/dir2/dir3/file1' (en POSIX)


await walkAndRun(
  './dist',
  ['.js', '.wasm', '.json'],
  async (file) => {
    console.log(file);
  }
);

const digest = await hashFile('./archivo.bin', 'SHA-256');
console.log(digest);
*/

