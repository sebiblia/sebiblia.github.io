
import { bib_verses as WLC_verses } from '../js_sbib/WLC_SBIB.js';
import { bib_verses as TKH_verses } from '../js_sbib/TKH_SBIB.js';
import { bib_verses as ALE_verses } from '../js_sbib/ALE_SBIB.js';

import { bib_verses as BYZ_verses } from '../js_sbib/BYZ_SBIB.js';
import { bib_verses as TR_verses } from '../js_sbib/TR_SBIB.js';
import { bib_verses as NES_verses } from '../js_sbib/NES_SBIB.js';
import { bib_verses as WH_verses } from '../js_sbib/WH_SBIB.js';

import * as filesys from "node:fs";
import * as readline from "node:readline";

const DEBUG_FILL_SPARTS = false;
const DEBUG_FILL_CRI = false;


const regex_scode = /\[([HGhg])(\d+)\]/g;

const MISSING = 'M';

const book_names = {
	"1":"genesis",
	"2":"exodus",
	"3":"leviticus",
	"4":"numbers",
	"5":"deuteronomy",
	"6":"joshua",
	"7":"judges",
	"8":"ruth",
	"9":"1_samuel",
	"10":"2_samuel",
	"11":"1_kings",
	"12":"2_kings",
	"13":"1_chronicles",
	"14":"2_chronicles",
	"15":"ezra",
	"16":"nehemiah",
	"17":"esther",
	"18":"job",
	"19":"psalms",
	"20":"proverbs",
	"21":"ecclesiastes",
	"22":"songs",
	"23":"isaiah",
	"24":"jeremiah",
	"25":"lamentations",
	"26":"ezekiel",
	"27":"daniel",
	"28":"hosea",
	"29":"joel",
	"30":"amos",
	"31":"obadiah",
	"32":"jonah",
	"33":"micah",
	"34":"nahum",
	"35":"habakkuk",
	"36":"zephaniah",
	"37":"haggai",
	"38":"zechariah",
	"39":"malachi",
	"40":"matthew",
	"41":"mark",
	"42":"luke",
	"43":"john",
	"44":"acts",
	"45":"romans",
	"46":"1_corinthians",
	"47":"2_corinthians",
	"48":"galatians",
	"49":"ephesians",
	"50":"philippians",
	"51":"colossians",
	"52":"1_thessalonians",
	"53":"2_thessalonians",
	"54":"1_timothy",
	"55":"2_timothy",
	"56":"titus",
	"57":"philemon",
	"58":"hebrews",
	"59":"james",
	"60":"1_peter",
	"61":"2_peter",
	"62":"1_john",
	"63":"2_john",
	"64":"3_john",
	"65":"jude",
	"66":"revelation",
};

const book_nums = {};

function fill_reversed_object(orig, reverse){
	for (const [key, value] of Object.entries(orig)) {
		reverse[value] = key;
		//console.log(`${key} = ${value}`);
	}
}

async function read_TRA_by_lines(file_nm, fix_it) {
	//console.log(file_nm);
	const f_stm = filesys.createReadStream(file_nm);
	
	const rl = readline.createInterface({
		input: f_stm,
		crlfDelay: Infinity
	});
	// Note: we use the crlfDelay option to recognize all instances of CR LF
	// ('\r\n') in input.txt as a single line break.

	const all_words = {};
	const all_socus = {};

	for await (const line of rl) {
		const by_vs = line.split('|');
		let vs_book = 0;
		let vs_chapter = 0;
		let vs_verse = 0;
		let vtxt = "";
		if(fix_it){
			const vid = by_vs[0].split(":");
			vs_book = Number(vid[0]);
			vs_chapter = Number(vid[1]);
			vs_verse = Number(vid[2]);

			const otxt = by_vs[1];
			vtxt = otxt.replace(/(?![[\]])[\p{P}\p{S}]/gu, "");		// Quitar signos de puntuacion EXEPTO '[' y ']'
		} else {
			vs_book = Number(by_vs[0]);
			vs_chapter = Number(by_vs[1]);
			vs_verse = Number(by_vs[2]);
			vtxt = by_vs[3];
		}

		const vr_out = {};

		//const aux = "" + vs_book + '|' + vs_chapter + '|' + vs_verse + '|' + vtxt;
		//console.log(vtxt);
		
		const book_nm = book_names[vs_book];

		const WLC_vr = WLC_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";
		const TKH_vr = TKH_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";
		const ALE_vr = ALE_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";

		const BYZ_vr = BYZ_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";
		const TR_vr = TR_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";
		const NES_vr = NES_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";
		const WH_vr = WH_verses?.[book_nm]?.[vs_chapter]?.[vs_verse] ?? "";

		const num_scod_WLC = get_verse_scod_num_ocus(WLC_vr);
		const num_scod_TKH = get_verse_scod_num_ocus(TKH_vr);
		const num_scod_ALE = get_verse_scod_num_ocus(ALE_vr);

		const num_scod_BYZ = get_verse_scod_num_ocus(BYZ_vr);
		const num_scod_TR = get_verse_scod_num_ocus(TR_vr);
		const num_scod_NES = get_verse_scod_num_ocus(NES_vr);
		const num_scod_WH = get_verse_scod_num_ocus(WH_vr);

		if(DEBUG_FILL_CRI){
			vr_out.VID = [vs_book, vs_chapter, vs_verse].join(':');
			vr_out.VTXT = vtxt;
			if(vs_book <= 39){
				vr_out.WLC = WLC_vr;
				vr_out.TKH = TKH_vr;
				vr_out.ALE = ALE_vr;
			} else {
				vr_out.BYZ = BYZ_vr;
				vr_out.TR = TR_vr;
				vr_out.NES = NES_vr;
				vr_out.WH = WH_vr;
			}
		}

		const parts = get_verse_parts(vtxt);
		const vscods = Object.keys(parts);
		let ii = 0;
		for(ii = 0; ii < vscods.length; ii++){
			const sco = vscods[ii];
			const vocus = parts[sco];
			let kk = 0;
			for(; kk < vocus.length; kk++){
				const ocu = vocus[kk];
				let tra = ocu.stx;
				tra = tra.toLowerCase().split(/\s+/).join(' ').trim();
				
				const idx = kk + 1;
				const row = "" + vs_book + '|' + vs_chapter + '|' + vs_verse + '|' + sco + '|' + idx + '|' + tra;

				const wd_keys = [sco, idx];
				const wd = wd_keys.reduce((acc, kk) => (acc[kk] ??= {}), vr_out);

				wd.tra = tra;

				const is_last = (kk == (vocus.length - 1));
				if(vs_book <= 39){
					wd.WLC = dec_scod(sco, num_scod_WLC);
					wd.TKH = dec_scod(sco, num_scod_TKH);
					wd.ALE = dec_scod(sco, num_scod_ALE);
				} else {
					wd.BYZ = dec_scod(sco, num_scod_BYZ);
					wd.TR = dec_scod(sco, num_scod_TR);
					wd.NES = dec_scod(sco, num_scod_NES);
					wd.WH = dec_scod(sco, num_scod_WH);
				}
				//console.log(row);
			}
		}

		if(vs_book <= 39){
			add_missing_scods('WLC', num_scod_WLC, vr_out);
			add_missing_scods('TKH', num_scod_TKH, vr_out);
			add_missing_scods('ALE', num_scod_ALE, vr_out);
		} else {
			add_missing_scods('BYZ', num_scod_BYZ, vr_out);
			add_missing_scods('TR', num_scod_TR, vr_out);
			add_missing_scods('NES', num_scod_NES, vr_out);
			add_missing_scods('WH', num_scod_WH, vr_out);
		}

		//const chp_keys = [vs_book, vs_chapter];
		//const chp_out = chp_keys.reduce((acc, kk) => (acc[kk] ??= {}), all_words);
		//chp_out[vs_verse] = vr_out;

		if(vs_book <= 39){
			add_out_vr_socus('WLC', all_socus, vr_out);
			add_out_vr_socus('TKH', all_socus, vr_out);
			add_out_vr_socus('ALE', all_socus, vr_out);
		} else {
			add_out_vr_socus('BYZ', all_socus, vr_out);
			add_out_vr_socus('TR', all_socus, vr_out);
			add_out_vr_socus('NES', all_socus, vr_out);
			add_out_vr_socus('WH', all_socus, vr_out);
		}

	}
	
	//console.dir(all_words, { depth: null, colors: true });

	//console.dir(all_socus, { depth: null, colors: true });
	return all_socus;
}

function get_verse_parts(vtxt){
	const rxo = regex_scode;
	let all_ocu = [];
	let sparts = {};
	let rr = null;
	let lstx = "";
	let lstx_beg = 0;
	let lstx_lng = 0;
	while((rr = rxo.exec(vtxt)) !== null){
		const kk = rr[1].trim().toUpperCase();
		const nn = "" + Number(rr[2]);
		const scod = `${kk}${nn}`;
		
		const txt_end = rr.index;
		let txt_beg = 0;
		if(all_ocu.length > 0){
			const prv = all_ocu[all_ocu.length - 1];
			txt_beg = prv.idx + prv.lng;
		} 
		const stx = vtxt.substring(txt_beg, txt_end).trim();
		if(stx.length > 0){
			lstx = stx;
			lstx_beg = txt_beg;
			lstx_lng = txt_end - txt_beg;
			if(DEBUG_FILL_SPARTS){
				console.log(`get_verse_parts. PART= ${lstx} ${lstx_beg} ${lstx_lng}`);
			}
		}

		let ocu = {
			idx: rr.index,
			lng: rr[0].length,
			stx: lstx,
			sidx: lstx_beg,
			slng: lstx_lng,
		};		

		if(DEBUG_FILL_SPARTS){
			console.log(`get_verse_parts. SCOD= ${scod} ${lstx} ${lstx_beg} ${lstx_lng}`);
		}
		
		if(sparts[scod] == null){ sparts[scod] = [] };
		sparts[scod].push(ocu);
					
		all_ocu.push(ocu);		
	}
	
	return sparts;
}

function get_verse_scod_num_ocus(vr){
	if (! vr){ return {}; }
	const scods = vr.trim().split(/\s+/);
	let ii = 0;
	const num_scod = {};
	for(; ii < scods.length; ii++){
		const scod = scods[ii];
		if(num_scod[scod] == null){
			num_scod[scod] = 1;
		} else {
			num_scod[scod]++;
		}
	}
	return num_scod;
}

function dec_scod(sco, num_scod){
	if(num_scod[sco] == null){
		return 0;
	}
	if(num_scod[sco] > 0){
		num_scod[sco]--;
		return 1;
	}
	return 0;
}

function add_missing_scods(name, num_scod, vr_out){
	const all_scod = Object.keys(num_scod);
	let ii = 0;
	for(ii= 0; ii < all_scod.length; ii++){
		const sco = all_scod[ii];
		if(num_scod[sco] == null){
			continue;
		}
		if(num_scod[sco] > 0){
			const nw_keys = [sco, MISSING];
			const wd = nw_keys.reduce((acc, kk) => (acc[kk] ??= {}), vr_out);
			wd.tra = MISSING;
			wd[name] = num_scod[sco];
		}
	}
	return 0;
}

function add_out_vr_socus(cri, all_socus, vr_out){
	const rx_scode = /[HGhg]\d+/;
	const out_scods = Object.keys(vr_out);
	let ii = 0;
	for(ii = 0; ii < out_scods.length; ii++){
		const sco = out_scods[ii];
		const matches = sco.match(rx_scode);
		if(! matches){
			continue;
		}

		const vr_socus = vr_out[sco];
		const socus = Object.keys(vr_socus);
		let jj = 0;
		for(jj = 0; jj < socus.length; jj++){
			const idx = socus[jj];
			const socu = vr_socus[idx];

			const num = socu[cri];
			if(num === undefined){
				if(DEBUG_FILL_CRI){
					console.log(`EMPTY CRI=${cri} for sco=${sco} idx=${idx}`)
					console.dir(vr_out, { depth: null, colors: true });
				}
				continue;
			}
			if(idx != MISSING){
				let in_kk = 'IN';
				if((num != 0) && (num != 1)){ throw new Error(`BAD num=${num} with sco=${sco} idx=${idx}`); }
				if(num == 0){ in_kk = 'OUT'; }
				const nw_keys = [cri, sco, socu.tra];
				const out_socu = nw_keys.reduce((acc, kk) => (acc[kk] ??= {}), all_socus);
				if(out_socu[in_kk] == null){
					out_socu[in_kk] = 1;
				} else {
					out_socu[in_kk]++;
				}
			} else {
				if(num < 1){ throw new Error(`BAD num=${num} with sco=${sco} idx=${idx}`); }
				const nw_keys = [cri, sco];
				const out_socu = nw_keys.reduce((acc, kk) => (acc[kk] ??= {}), all_socus);
				if(out_socu[MISSING] == null){
					out_socu[MISSING] = num;
				} else {
					out_socu[MISSING] += num;
				}
			}
		}
	}
}

function remove_puntuation(){
	if (process.argv.length < 3) {
		console.log('Usage: node ' + process.argv[1] + ' <TXT>');
		process.exit(1);
	}

	const otxt = process.argv[2];

	//const vtxt = otxt.replace(/(?![[\]])\p{P}/gu, "");
	const vtxt = otxt.replace(/(?![[\]])[\p{P}\p{S}]/gu, "");
	console.log(vtxt);
}

async function main_print_scods_tab(){
	if (process.argv.length < 3) {
		console.log('Usage: node ' + process.argv[1] + ' <file_name>');
		process.exit(1);
	}

	let file_nm = process.argv[2];
	let tra_nm = null;
	if(file_nm.includes('KJVs')){
		tra_nm = 'KJVs';
	}
	if(file_nm.includes('RVAs')){
		tra_nm = 'RVAs';
	}
	let fix_it = true;
	if(file_nm.includes('.fix')){
		fix_it = false;
	}

	const all_socus = await read_TRA_by_lines(file_nm, fix_it);

	let pth = null;
	pth = `./SOCUS_${tra_nm}_WLC.js`;
	write_file(all_socus.WLC, pth);
	pth = `./SOCUS_${tra_nm}_TKH.js`;
	write_file(all_socus.TKH, pth);
	pth = `./SOCUS_${tra_nm}_ALE.js`;
	write_file(all_socus.ALE, pth);

	pth = `./SOCUS_${tra_nm}_BYZ.js`;
	write_file(all_socus.BYZ, pth);
	pth = `./SOCUS_${tra_nm}_TR.js`;
	write_file(all_socus.TR, pth);
	pth = `./SOCUS_${tra_nm}_NES.js`;
	write_file(all_socus.NES, pth);
	pth = `./SOCUS_${tra_nm}_WH.js`;
	write_file(all_socus.WH, pth);
}

function write_file(full_file, pth){
	const obj_out = JSON.stringify(full_file, null, "  ");

	const file_str = `

export const all_socu = ${obj_out};

`;

	filesys.writeFileSync(pth, file_str);
	console.log("WROTE FILE=" + pth);
}

main_print_scods_tab();

//remove_puntuation();
