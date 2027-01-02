
import { sw_json_fnam, all_cached, CACHE_NAME, } from '../sw_data/SW_MODULE.js';

import { bib_chapter_sizes, } from './sf_bib_chapter_sizes.js';

import { get_new_dv_under, scroll_to_top, toggle_select_option, get_opt_id, 
} from './sf_select_option_mgr.js';

import { verse_to_min_greek, verse_to_may_greek, verse_to_hebrew, get_text_analysis, make_strong_ref, get_scode_def, get_citation, 
	get_scode_mutus, get_scode_roots, get_next_scode, get_prev_scode, fill_bibobj_vtxt, fill_bibobj_cit_and_ref, local_scod_bibles, 
	get_verse_refs, get_socus_text, fill_cri_asc, fill_loc_asc, CLOSING_STRONG_CHAR, get_scode_full_def, loc_to_sloc,
	start_dv_pbar, end_dv_pbar,
} from './sf_bible_mgr.js';

import { init_lang, } from './sf_lang_mgr.js';
import { init_biblang, eval_biblang_command, set_biblang_conf, verse_disp, get_txt_matches, cmp_verses,  
	conf_to_mini, mini_to_conf, encode_mini, decode_mini, OT_nams, NT_nams, LOC_nams, add_dbg_log, inc_progress,
} from './sf_biblang_mgr.js'

import { DB_NAME, STORE_NAMES, open_db, write_db_obj, read_db_obj, delete_db_obj, list_store_ids, list_db_stores,
	list_dbs_and_versions,
} from './sf_db_mgr.js';

const SERVICE_WORKER_PATH = "../ComaBIbliaServiceWorker.js";
const RUN_WITH_SERVICE_WORKER = false;


const DEBUG_FILL_VERSES = false;
const DEBUG_TEXT_ANA = false;
const DEBUG_SCODS = false;
const DEBUG_POP_MENU = false;
const DEBUG_FILL_SPARTS = false;
const DEBUG_VERSE_REFS = false;
const DEBUG_HREFS = false;
const DEBUG_INSERT_TAGS = false;
const DEBUG_CALC_NXT_PRESENT = false;
const DEBUG_ADD_SCOD_OCUS = false;
const DEBUG_PERSISTANCE = false;
const DEBUG_FORMAT = false;
const DEBUG_MOUSE = false;
const DEBUG_HISTORY = false;
const DEBUG_SET_CSS = false;
const DEBUG_TXTA_STGS = false;
const DEBUG_LOAD_LOCAL_BIBLE = false;
const DEBUG_SYNC_LOCAL_BIBLE = false;
const DEBUG_FILTER_BIBS = false;
const DEBUG_SW_UPDATE = false;

const WITH_AUX_BUTTON = false;

export let gvar = {};

const MIN_VERSES_FOR_IDX_NAV = 300;

const GET_var_expr = "biblang";
const GET_var_conf = "conf";

const PERSISTANT_STATE = true;		// DO NOT CHANGE. ONLY FOR DEBUGGING CHANGE TO false.
const STORAGE_STATE_ID = "STORAGE_STATE_ID";

const SUF_SCOD_DEF = "_scod_def";
const SUF_VERSE_TXT = "_verse_txt";
const SUF_VERSE_PRE = "_verse_pre";

const id_old_test = "id_old_test";
const id_new_test = "id_new_test";
const id_loc_bib = "id_loc_bib";

export const id_select = "id_select";

const id_verses = "id_verses";		// used in sf_bible_mgr.js NEVER change it.
const id_menus = "id_menus";
const id_grid_text_analysis = "id_grid_text_analysis";
const id_home_tit = "id_home_tit";
const id_pop_menu_sele = "id_pop_menu_sele";
const id_search_butt = "id_search_butt";
const id_repeat_butt = "id_repeat_butt";
const id_back_butt = "id_back_butt";
const id_forward_butt = "id_forward_butt";
const id_search = "id_search";
const id_dbg_data = "id_dbg_data";
const id_history = "id_history";
const id_books = "id_books";
const id_examples = "id_examples";
const id_variables = "id_variables";
const id_show_link = "id_show_link";
const id_save_history = "id_save_history";
const id_load_history = "id_load_history";
const id_reset_history = "id_reset_history";
const id_save_result = "id_save_result";
const id_list_name = "id_list_name";
const id_his_opers = "id_his_opers";
const id_add_comment = "id_add_comment";
const id_his_comment = "id_his_comment";
const id_menu_tok = "id_menu_tok";
const id_header = "id_header";
const id_info = "id_info";
const id_scodes = "id_scodes";
const id_del_expr = "id_del_expr";
const id_menu_scod_def = "id_menu_scod_def";
const id_submenu_scods = "id_submenu_scods";
const id_full_scod_def = "id_full_scod_def";
const id_dv_evaluating = "id_dv_evaluating";
const id_evaluating_bar = "id_evaluating_bar";
const id_evaluating_name = "id_evaluating_name";
const id_tra_txt = "id_tra_txt";
const id_verse_refs = "id_verse_refs";
const id_show_message = "id_show_message";

const id_butt_history = "id_butt_history";
const id_butt_books = "id_butt_books";
const id_butt_examples = "id_butt_examples";
const id_butt_variables = "id_butt_variables";
const id_butt_debug = "id_butt_debug";
const id_butt_show_link = "id_butt_show_link";
const id_butt_load_history = "id_butt_load_history";

const id_choose_modu_bibles = "id_choose_modu_bibles";
const id_rx_bibles = "id_rx_bibles";
const id_loading_bibles = "id_loading_bibles";
const id_loaded_bibles = "id_loaded_bibles";
const id_bibles_all_loaded = "id_bibles_all_loaded";
const id_bible_edit_item = "id_bible_edit_item";

const id_biblang_dv_pbar = "id_biblang_dv_pbar";
const id_biblang_pbar = "id_biblang_pbar";


const id_bible_sele_mode = 1;
const id_bible_dele_mode = 2;
const id_bible_edit_mode = 3;
const id_bible_save_mode = 4;


const MYSWORD_KIND = "MYSWORD_KIND";
const MYBIBLE_KIND = "MYBIBLE_KIND";

const GREEK_PREFIX = "G";
const SCOD_PREFIX = "[";
const SCOD_SUFIX = "]";

const simbol_chars = {
UP:'\u2191',
DOWN:'\u2193',
};

const id_dv_tab = "id_dv_tab";
const tab_txt = "TAB";

const id_crit_sele = "id_crit_sele";
const id_expression = "id_expression";

//const crit_regex = /[^(]*\(([^)]+)\).*/;
const crit_regex = /[^(]*\(([^)]+)\).*/;

function get_crit_cod(val_sel){
	const matches = val_sel.match(crit_regex);
	
	if(matches){
		if(DEBUG_POP_MENU){ console.log(matches); }
		let cod = matches[1].trim();
		return cod;
	}
	return null;
}

function set_selec(dv_ret, val_sel){
	const cod = get_crit_cod(val_sel);
	if(cod != null){
		dv_ret.innerHTML = cod;
		if(dv_ret.update_ui_fn != null){
			dv_ret.update_ui_fn(dv_ret, cod);
		}
	}
}

function add_menu(dv_menus, dv_menu, ops_menu, cls_itms){
	dv_menu.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		const all_ops = Object.values(ops_menu);
		if(dv_menu.get_options_fn != null){
			dv_menu.get_options_fn(all_ops);
		}

		const cls_men = ["is_block", "grid_menus_back", "grid_item_all_col"];
		toggle_select_option(dv_menus, id_crit_sele, all_ops, function(dv_ret, dv_ops, val_sel, idx_sel){
			if(dv_menu.selec_option_fn != null){
				dv_menu.selec_option_fn(dv_menu, dv_ret, dv_ops, val_sel, idx_sel);
			} else {
				set_selec(dv_menu, val_sel);
				dv_ops.remove();
			}
		}, cls_men, cls_itms);
		return;
	});
}

function get_tgt_rx_options(all_ops){
	const dv_old_tes = document.getElementById(id_old_test);
	const dv_new_tes = document.getElementById(id_new_test);
	const dv_loc_bib = document.getElementById(id_loc_bib);
	all_ops[0] += dv_old_tes.innerHTML;
	all_ops[1] += dv_new_tes.innerHTML;
	all_ops[2] += dv_loc_bib.innerHTML;
	return all_ops;
}

function set_tra_cls_itm_ui(id_itm){
	const dv_itm = document.getElementById(id_itm);
	if(dv_itm == null){
		return;
	}
	const cod = get_crit_cod(dv_itm.innerHTML.trim());
	if(cod != null){
		dv_itm.classList.add("is_option");
	}
}

function go_home_sebib(){
	//const loc = document.location.host;
	//window.open(loc);
	const url = window.location.origin + window.location.pathname;
	window.location.href = url;
	//window.location.href = `https://sebiblia.github.io`;
}

function init_menus(){
	
	const dv_home_tit = document.getElementById("id_home_tit");
	dv_home_tit.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		go_home_sebib();
	});		
		
	const dv_menus = document.getElementById(id_menus);
	
	const dv_old_tes = document.getElementById(id_old_test);
	dv_old_tes.classList.add("is_match_ot");
	add_menu(dv_menus, dv_old_tes, gvar.old_crit_txt, ["is_option", "is_match_ot"]);

	const dv_new_tes = document.getElementById(id_new_test);
	dv_new_tes.classList.add("is_match_nt");
	add_menu(dv_menus, dv_new_tes, gvar.new_crit_txt, ["is_option", "is_match_nt"]);

	const dv_loc_bib = document.getElementById(id_loc_bib);
	dv_loc_bib.classList.add("is_match_loc");
	dv_loc_bib.get_options_fn = loc_bib_get_options;
	dv_loc_bib.selec_option_fn = loc_bib_selec_option;
	add_menu(dv_menus, dv_loc_bib, gvar.loc_bible_nams, ["is_option", "is_match_loc"]);

	const dv_tra_txt = document.createElement("div");
	dv_loc_bib.after(dv_tra_txt);

	const straid = gvar.lang_utra[gvar.lang];
	
	dv_tra_txt.id = id_tra_txt;
	dv_tra_txt.classList.add("bib_item", "is_option");
	dv_tra_txt.classList.add("is_match_dic");
	dv_tra_txt.innerHTML = straid;
	dv_tra_txt.update_ui_fn = (dv_ret, cod) => {
		//set_ui_tra(dv_ret, cod);
		refresh_text_analysis();
	};
	//dv_tra_txt.set_cls_itm_fn = set_tra_cls_itm_ui;
	add_menu(dv_menus, dv_tra_txt, gvar.tra_txt, ["is_option", "is_match_dic"]);
	//set_ui_tra(dv_tra_txt, dv_tra_txt.innerHTML.trim());
	
	const dv_search = document.getElementById(id_search);
	const inp_box = document.createElement("input");
	inp_box.id = id_expression;
	inp_box.classList.add("width_95", "big_font");
	inp_box.value = "G66";
	inp_box.type = "text";
	dv_search.appendChild(inp_box);
	
	const dv_del_expr = document.createElement("div");
	dv_del_expr.id = id_del_expr;
	dv_del_expr.classList.add("delete_expr");
	dv_del_expr.innerHTML = "X";
	dv_del_expr.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		inp_box.value = "";
	});		
	dv_search.appendChild(dv_del_expr);
	
	const dv_search_butt = document.getElementById(id_search_butt);
	dv_search_butt.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		await do_select();
	});

	const dv_repeat_butt = document.getElementById(id_repeat_butt);
	dv_repeat_butt.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		const his = gvar.biblang.history;
		const dv_expr = document.getElementById(id_expression);
		const idx = his.length - 2;
		if((idx >= 0) && (idx < his.length)){
			const hobj = his[idx];
			dv_expr.value = hobj.expr;
			const conf = hobj.conf;
			await do_select(conf);
		}
	});

	const dv_back_butt = document.getElementById(id_back_butt);
	dv_back_butt.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		back_history();
	});

	const dv_forward_butt = document.getElementById(id_forward_butt);
	dv_forward_butt.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		forward_history();
	});

	inp_box.addEventListener('keydown', async function(ev) {
		if(ev.key === "Enter"){
			ev.stopPropagation();
			await do_select();
		}
	});
	
	let dv_button = null;
	let clk_hdlr = null;
	
	dv_button = document.getElementById("id_pop_menu"); // this id must be the same to the id in the HTML page.
	clk_hdlr = toggle_pop_menu;
	if(dv_button != null){ dv_button.click_handler = clk_hdlr; dv_button.addEventListener('click', clk_hdlr); }
}

function get_ui_conf(){
	const dv_old_tes = document.getElementById(id_old_test);
	const oldt = dv_old_tes.innerHTML.trim();
	const dv_new_tes = document.getElementById(id_new_test);
	const newt = dv_new_tes.innerHTML.trim();
	const dv_loc_bib = document.getElementById(id_loc_bib);
	const loc_bib = dv_loc_bib.innerHTML.trim();
	//const dv_rx_tgt = document.getElementById("id_rx_tgt");

	//const rxtgt = dv_rx_tgt.rx_in_cod;
	const rxtgt = "LOC";
	const otxt = gvar.biblang.presentation;
	const dv_expr = document.getElementById(id_expression);
	const expr = dv_expr.value.trim();

	const rxin = rxtgt.toLowerCase();
	const txtout = otxt.toLowerCase();
	
	const conf = {};
	conf.curr_OT = oldt;
	conf.curr_NT = newt;
	conf.curr_LOC = loc_bib;
	conf.regex_input = rxin;
	conf.presentation = txtout;
	conf.expr = expr;
	return conf;
}

function set_ui_conf(conf){
	if(conf == null){
		return;
	}
	const dv_old_tes = document.getElementById(id_old_test);
	if(conf.curr_OT != null){
		dv_old_tes.innerHTML = conf.curr_OT;
	}
	const dv_new_tes = document.getElementById(id_new_test);
	if(conf.curr_NT != null){
		dv_new_tes.innerHTML = conf.curr_NT;
	}
	const dv_loc_bib = document.getElementById(id_loc_bib);
	if(conf.curr_LOC != null){
		dv_loc_bib.innerHTML = conf.curr_LOC;
	}
	const dv_expr = document.getElementById(id_expression);
	if(conf.expr != null){
		dv_expr.value = conf.expr;
	}
}

function fix_loc_bib(loc_bib){
	gvar.selected_mod_bibs ??= {};
	if((gvar.loc_bible_nams[loc_bib] == null) && (gvar.selected_mod_bibs[loc_bib] == null)){
		return gvar.default_bible;
	}
	return loc_bib;
}

async function do_select(prv_conf){
	gvar.id_load_file_caller = id_select;

	const dv_old_tes = document.getElementById(id_old_test);
	const oldt = dv_old_tes.innerHTML.trim();
	const dv_new_tes = document.getElementById(id_new_test);
	const newt = dv_new_tes.innerHTML.trim();
	const dv_loc_bib = document.getElementById(id_loc_bib);
	let loc_bib = dv_loc_bib.innerHTML.trim();
	//const dv_rx_tgt = document.getElementById("id_rx_tgt");
	const dv_expr = document.getElementById(id_expression);
	const expr = dv_expr.value.trim();

	loc_bib = fix_loc_bib(loc_bib);
	
	//const rxtgt = dv_rx_tgt.rx_in_cod;
	const rxtgt = "LOC";
	const rxin = rxtgt.toLowerCase();

	const dv_dbg_log = document.getElementById(id_dbg_data);
	if(dv_dbg_log != null){
		gvar.dbg_biblang = true;
	} else {
		gvar.dbg_biblang = false;
	}

	let conf = prv_conf;
	if(conf == null){
		conf = {};
		conf.curr_OT = oldt;
		conf.curr_NT = newt;
		conf.curr_LOC = loc_bib;
		conf.regex_input = rxin;
	}

	await clear_verses();
	gvar.biblang.dv_pbar = start_dv_pbar(gvar.all_msg.finding, id_biblang_dv_pbar, id_biblang_pbar);

	//start_biblang_command();		
	const bl_obj = await eval_biblang_command(expr, conf);

	fill_search_info(bl_obj);
	await fill_verses(bl_obj);

	//end_biblang_command();
	
	if(dv_dbg_log != null){
		toggle_dbg_info("keep");
	}

	end_dv_pbar(id_biblang_dv_pbar);
	write_storage_state();
	
	const dv_hist = document.getElementById(id_history);
	if(dv_hist != null){
		toggle_history_info("keep");
	}
	const dv_vars = document.getElementById(id_variables);
	if(dv_vars != null){
		toggle_variables_info("keep");
	}
}

function init_handlers(){
	//const dv_verses = document.getElementById(id_verses);
	//dv_verses.classList.add("contain_scroll");
	
	window.addEventListener('popstate', pop_history_handler);
	window.addEventListener('mousedown', (ev1) => {
		if((ev1.button === 0) && (gvar != null)){
			gvar.skip_click = false;
			gvar.during_click = true;
			if(DEBUG_MOUSE){ console.log('LF_DOWN'); }
		}
		if((ev1.button === 2) && (gvar != null)){
			gvar.skip_click = false;
			if(DEBUG_MOUSE){ console.log('RG_DOWN'); }
		}
	});
	window.addEventListener('mouseup', (ev1) => {
		if((ev1.button === 0) && (gvar != null)){
			gvar.during_click = false;
			//console.log('CLIKUP');
			if(DEBUG_MOUSE){ console.log('LF_UP'); }
		}
		if((ev1.button === 2) && (gvar != null) && (gvar.during_click)){
			gvar.skip_click = true;
			if(DEBUG_MOUSE){ console.log('SKIP_CLICK'); }
		}
	});
	window.addEventListener('contextmenu', (ev1) => {
		ev1.preventDefault();
	});

	add_drag_handler(id_search, back_history, forward_history);
	add_drag_handler(id_select, back_history, forward_history);
	add_drag_handler(id_verses, go_prev_chapter, go_next_chapter);
}

function  add_drag_handler(id_dv_drag, prev_fn, next_fn, pm_fn){
	const dv_drag = document.getElementById(id_dv_drag);
	let startX = 0;
	let startY = 0;
	let startTime = 0;
	let huboArrastre = false;
	const umbralClic = 10; // píxeles: si se mueve más que esto, es arrastre, no clic
	const tiempoMaxRapido = 250; // ms: menos de esto = rápido; más = lento
	const umbralDistancia = 50;

	dv_drag.style.touchAction = 'pan-y';

	dv_drag.addEventListener('pointerdown', (ev1) => {
		startX = ev1.clientX;
		startY = ev1.clientY;
		huboArrastre = false;
		startTime = performance.now();
	});

	dv_drag.addEventListener('pointermove', (ev1) => {
		if (huboArrastre) return;
		const dist = Math.hypot(ev1.clientX - startX, ev1.clientY - startY);
		if (dist > umbralClic) {
			huboArrastre = true;
		}
	});

	// Fase de captura (tercer argumento = true) para atrapar el click antes que llegue al hijo
	dv_drag.addEventListener('click', (ev1) => {
			if(huboArrastre){
				ev1.preventDefault();
				ev1.stopPropagation();
				huboArrastre = false;
			}
		},
		true
	);

	dv_drag.addEventListener('pointerup', async (ev1) => {
		if (!huboArrastre) return;

		const deltaX = ev1.clientX - startX;
		const deltaY = ev1.clientY - startY;
		const duracion = performance.now() - startTime; // en milisegundos
		const distancia = Math.abs(deltaX);
		const velocidad = distancia / duracion; // píxeles por milisegundo (ej. 0.5 px/ms = 500 px/s)

		if((distancia < umbralDistancia) || (distancia <= Math.abs(deltaY))) {
			return;
		}

		const esRapido = (duracion <= tiempoMaxRapido);
		if(! esRapido){
			return; // lento -> no hacer nada
		}

		if(deltaX > 0){
			prev_fn?.(pm_fn);
		} else {
			next_fn?.(pm_fn);
		}

		// Pequeño reseteo de seguridad por si no se dispara 'click' (ej. arrastre cancelado)
		setTimeout(() => {
			huboArrastre = false;
		}, 0);
	});
}

async function forward_history(){
	let idx = gvar.biblang.his_idx_pop;
	if(idx == null){
		return;
	}
	await do_history_idx(idx + 1);
}

async function back_history(){
	let idx = gvar.biblang.his_idx_pop;
	if(idx == null){
		const his = gvar.biblang.history;
		idx = his.length - 1;
	} else {
		idx--;
	}
	await do_history_idx(idx);
}

async function do_history_idx(idx){
	if(DEBUG_HISTORY){
		console.log(`do_history_idx. idx = ${idx}`);
	}
	const his = gvar.biblang.history;
	if((idx >= 0) && (idx < his.length)){
		const dv_expr = document.getElementById(id_expression);
		const hobj = his[idx];
		dv_expr.value = hobj.expr;
		const conf = hobj.conf;
		
		gvar.biblang.recovering_his = true;
		gvar.biblang.his_idx_pop = idx;
		await do_select(conf);
	}
}

async function pop_history_handler(ev){
	if(DEBUG_HISTORY){
		console.log(`pop_history_handler`);
		console.log(ev);
	}
	if(ev.state){
		const idx = ev.state;
		await do_history_idx(idx);
	}
}

async function register_service_worker() {
	if(! ('serviceWorker' in navigator)){
		console.error(`! ('serviceWorker' in navigator)`);
		return;
	}

	try {
		// Resuelve relativo al archivo actual (code/sf_search_mgr.js) -> ../sw.js
		const sw_url = new URL(SERVICE_WORKER_PATH, import.meta.url);
		const reg = await navigator.serviceWorker.register(sw_url.href, { type: 'module' });
		gvar.sw_scope = reg.scope;
		console.log(`SW registrado: ${reg.scope}`);
	} catch (err) {
		console.error(`Error registrando SW: ${err}`);
	}
}

export async function start_srch_mgr(curr_lang){
	init_lang(curr_lang);
	init_biblang(curr_lang);
	init_menus();
	if(PERSISTANT_STATE){ 
		read_storage_state(); 
		window.addEventListener('beforeunload', write_storage_state);
	}
	init_handlers();
	init_shortcuts();

	await sync_modu_bibs();
	
	const conf = set_search_from_url();
	if(conf != null){
		clean_params_in_url();
		await do_select(conf);
	}

	try {
		if(RUN_WITH_SERVICE_WORKER){
			register_service_worker()
				.catch((err) => { console.error('register_service_worker error.', err); });
			update_cache()
				.catch((err) => { console.error('update_cache error.', err); });
		} else {
			unregister_all_service_workers({ clearCaches: true })
				.catch((err) => { console.error('unregister_all_service_workers error.', err); });
		}
	} catch(err) {
		console.error(`ERROR WITH SW MANAGEMENT`, err);
	}
}

function clean_params_in_url(){
	const url = window.location.origin + window.location.pathname;
	window.history.replaceState([], document.title, url);;
}

function get_conversion_func(){
	let otxt = gvar.biblang.presentation.toUpperCase();
	const rxi_val = gvar.biblang.regex_input.toUpperCase();
	if(rxi_val == "LOC"){
		otxt = "ASC";
	}
}

export function vid_to_bibobj(vrs_cod){
	const cod_ver = vrs_cod.split(':');
	const id_ver = cod_ver.join('_');
	const bibobj = {};
	
	bibobj.id_dv_ver = id_ver;
	bibobj.book = Number(cod_ver[0]);
	bibobj.chapter = Number(cod_ver[1]);
	bibobj.verse = Number(cod_ver[2]);
	bibobj.cri_txt = gvar.biblang.curr_OT;
	if(bibobj.book > 39){
		bibobj.cri_txt = gvar.biblang.curr_NT;
	}
	const n2b = gvar.num2book_en;
	bibobj.book_name = n2b[bibobj.book];
	bibobj.conv_fn = verse_to_hebrew;
	if(bibobj.book > 39){
		bibobj.conv_fn = verse_to_min_greek;
	}
	if(bibobj.cri_txt == "LXX"){
		bibobj.conv_fn = verse_to_min_greek;
	}
	
	const vs_id = "" + bibobj.book + ":" + bibobj.chapter + ":" + bibobj.verse;
	bibobj.ocus_vs_id = vs_id;
			
	return bibobj;
}

async function fill_sdefs(bl_obj){
	if(bl_obj.fill_only_data){
		return;
	}
	
	const dv_select = document.getElementById(id_select);
	let dv_scodes = document.getElementById(id_scodes);
	if(dv_scodes == null){
		dv_scodes = document.createElement("div");
		dv_scodes.id = id_scodes;
		dv_scodes.classList.add("search_scodes");
		dv_select.after(dv_scodes);
	}
	
	const lang = gvar.lang;
	
	const no_sco = ((bl_obj.all_scods == null) || (bl_obj.all_scods.length == 0));
	const no_vrs = ((bl_obj.lverses == null) || (bl_obj.lverses.length == 0));
	if(! no_vrs){
		if(no_sco){
			dv_scodes.remove();
			return;
		}
	}
	
	const all_scods = bl_obj.all_scods;
	dv_scodes.innerHTML = "";
	
	let ii = 0;
	for(ii = 0; ii < all_scods.length; ii++){
		const scod = all_scods[ii];
		let cls = "is_match_ot";
		
		let conv_fn_nt = verse_to_hebrew;
		const is_gre = scod.startsWith(GREEK_PREFIX);
		if(is_gre){
			cls = "is_match_nt";
			conv_fn_nt = verse_to_min_greek;
		}
		
		const dv_def = document.createElement("div");
		dv_def.id = scod + SUF_SCOD_DEF;
		dv_def.classList.add("full_width");
		const sdef = await get_scode_def(scod, lang);
		
		const sco_txt = conv_fn_nt(sdef.asc);
		const htm = `<span class="scode_info ${cls} is_match_scod">${scod}</span> <span>${sco_txt} (${sdef.asc})</span>: ${sdef.def}`;
		dv_def.innerHTML = htm;
		dv_scodes.appendChild(dv_def);
		
		dv_def.addEventListener('click', function() {
			if((gvar != null) && gvar.skip_click){ return; }
			gvar.id_load_file_caller = id_select;
			const dv_scod_acts = toggle_scod_actions(dv_def, scod);
			toggle_scod_full_def(dv_scod_acts, scod);
			scroll_to_top(dv_def);
		});

		add_drag_handler(dv_def.id, go_prev_scod, go_next_scod, scod);
	}
}

function fill_search_info(bl_obj){
	const dv_select = document.getElementById(id_select);
	let dv_info = document.getElementById(id_info);
	if(dv_info == null){
		dv_info = document.createElement("div");
		dv_info.id = id_info;
		dv_info.classList.add("search_info");
		dv_select.after(dv_info);

		add_drag_handler(id_info, go_prev_crono, go_next_crono);
	}
	
	const lang = gvar.lang;
	
	const has_ocu = ((bl_obj.all_ocu != null) && (Object.keys(bl_obj.all_ocu).length > 0));
	const has_sco = ((bl_obj.all_scods != null) && (bl_obj.all_scods.length > 0));
	const has_vrs = ((bl_obj.lverses != null) && (bl_obj.lverses.length > 0));
	
	dv_info.innerHTML = "";

	const dv_igrid = document.createElement("div");
	dv_igrid.classList.add("grid_search_info");
	dv_info.appendChild(dv_igrid);

	const oldt = gvar.biblang.curr_OT;
	const newt = gvar.biblang.curr_NT;
	const loc_bib = gvar.biblang.curr_LOC;
	const itv_str = bl_obj.intervals.map(rr => ("[" + rr.join("-") + "]")).join(" ");
	const rxi_val = gvar.biblang.regex_input.toUpperCase();
	let rx_in = loc_bib;
	let cls_rx_in = "is_match_loc";
	if(rxi_val == "OT"){
		rx_in = oldt;
		cls_rx_in = "is_match_ot";
	}
	if(rxi_val == "NT"){
		rx_in = newt;
		cls_rx_in = "is_match_nt";
	}

	let dv_itm = null;
	
	let htm = "";
	if(has_sco || ! has_vrs){
		htm += `<span class="ot_info is_match_ot">${oldt}</span> <span class="nt_info is_match_nt">${newt}</span> -> `;
	}
	if(rx_in == loc_bib){
		htm += `<span class="loc_info is_match_loc">${loc_bib}</span>`;
	}
	if(rx_in == oldt){
		htm += `<span class="loc_info"><span class="is_match_ot">OT:${oldt}</span>, <span class="is_match_loc">NT:${loc_bib}</span></span>`;
	}
	if(rx_in == newt){
		htm += `<span class="loc_info"><span class="is_match_loc">OT:${loc_bib}</span>, <span class="is_match_nt">NT:${newt}</span></span>`;
	}
	if(htm.length > 0){
		dv_itm = document.createElement("div");
		dv_itm.classList.add("search_item");
		dv_itm.innerHTML = htm;
		dv_igrid.appendChild(dv_itm);
	}

	if(has_ocu || ! has_vrs){
		dv_itm = document.createElement("div");
		dv_itm.classList.add("search_item");
		dv_itm.innerHTML = 
			`<span class="rx_in_info">${gvar.all_msg.text_search} ${rxi_val} (<span class="rx_in_info_bib ${cls_rx_in}">${rx_in}</span>)</span>`;
		dv_igrid.appendChild(dv_itm);
		
		dv_itm = document.createElement("div");
		dv_itm.classList.add("search_item");
		dv_itm.innerHTML = `<span class="intervals_info">${gvar.all_msg.intervals_search} ${itv_str}</span>`;
		dv_igrid.appendChild(dv_itm);		
	}
	
	const all_vrs = bl_obj.lverses;
	if(all_vrs != null){
		const tot = "" + bl_obj.lverses.length;
		dv_itm = document.createElement("div");
		dv_itm.classList.add("search_item");
		dv_itm.innerHTML = `${gvar.all_msg.tot_versees}: ${tot}`;
		dv_igrid.appendChild(dv_itm);
		
		
		const dv_cn_chp_nav = document.createElement("div");
		dv_cn_chp_nav.classList.add("chap_nav");
		dv_igrid.appendChild(dv_cn_chp_nav);

		const dv_chp_nav = document.createElement("div");
		dv_chp_nav.classList.add("grid_chap_nav");
		dv_cn_chp_nav.appendChild(dv_chp_nav);
		
		const dv_prv_chp = document.createElement("div");
		dv_prv_chp.classList.add("is_button", "prev_chap");
		dv_prv_chp.innerHTML = gvar.all_msg.prev_chapter;
		dv_chp_nav.appendChild(dv_prv_chp);
		dv_prv_chp.addEventListener('click', () => {
			if((gvar != null) && gvar.skip_click){ return; }
			go_prev_chapter();
		});
		
		const dv_prv_crono = document.createElement("div");
		dv_prv_crono.classList.add("is_button", "prev_crono");
		dv_prv_crono.innerHTML = gvar.all_msg.prev_crono;
		dv_chp_nav.appendChild(dv_prv_crono);
		dv_prv_crono.addEventListener('click', () => {
			if((gvar != null) && gvar.skip_click){ return; }
			go_prev_crono();
		});
		
		const dv_num_vrs = document.createElement("input");
		dv_num_vrs.classList.add("input_num_verse");
		dv_num_vrs.value = 1;
		dv_num_vrs.type = "number";
		dv_chp_nav.appendChild(dv_num_vrs);
		dv_num_vrs.addEventListener('keydown', async function(ev) {
			if(ev.key === "Enter"){
				ev.stopPropagation();
				go_verse(dv_num_vrs.value);
			}
		});

		const dv_go = document.createElement("div");
		dv_go.classList.add("is_button", "go_num_verse");
		dv_go.innerHTML = gvar.all_msg.go_to_num_verse;
		dv_chp_nav.appendChild(dv_go);
		dv_go.addEventListener('click', () => {
			if((gvar != null) && gvar.skip_click){ return; }
			go_verse(dv_num_vrs.value);
		});
		
		const dv_nxt_crono = document.createElement("div");
		dv_nxt_crono.classList.add("is_button", "next_crono");
		dv_nxt_crono.innerHTML = gvar.all_msg.next_crono;
		dv_chp_nav.appendChild(dv_nxt_crono);
		dv_nxt_crono.addEventListener('click', () => {
			if((gvar != null) && gvar.skip_click){ return; }
			go_next_crono();
		});
		
		const dv_nxt_chp = document.createElement("div");
		dv_nxt_chp.classList.add("is_button", "next_chap");
		dv_nxt_chp.innerHTML = gvar.all_msg.next_chapter;
		dv_chp_nav.appendChild(dv_nxt_chp);
		dv_nxt_chp.addEventListener('click', () => {
			if((gvar != null) && gvar.skip_click){ return; }
			go_next_chapter();
		});
	}
	
}

function in_nodejs(){
	return (typeof window === 'undefined');
}

async function clear_verses(){
	if(in_nodejs()){	// working from node
		return null;
	}
	const dv_verses = document.getElementById(id_verses);
	dv_verses.innerHTML = "";

	await new Promise((resolve) => requestAnimationFrame(resolve));
	// Aquí ya se ejecutó al menos un tick previo al pintado del siguiente frame.

	// Si tienes un cálculo pesado síncrono justo después y quieres asegurar un paint completo:
	await new Promise((resolve) => {
		requestAnimationFrame(() => requestAnimationFrame(resolve));
	});

	return dv_verses;
}

export async function fill_verses(bl_obj){
	if(bl_obj.fill_only_data == null){
		bl_obj.fill_only_data = gvar.as_local;
	}
	const only_data = bl_obj.fill_only_data;
	gvar.last_all_bibobj = [];
	const all_bibobj = gvar.last_all_bibobj;
	
	const all_vrs = bl_obj.lverses;
	const oldt = gvar.biblang.curr_OT;
	const newt = gvar.biblang.curr_NT;
	const loc_bib = gvar.biblang.curr_LOC;
	let otxt = gvar.biblang.presentation.toUpperCase();
	const rxi_val = gvar.biblang.regex_input.toUpperCase();
	if(rxi_val == "LOC"){
		otxt = "ASC";
	}
		
	if(! only_data){
		const dv_old_tes = document.getElementById(id_old_test);
		dv_old_tes.innerHTML = oldt;
		const dv_new_tes = document.getElementById(id_new_test);
		dv_new_tes.innerHTML = newt;
		const dv_loc_bib = document.getElementById(id_loc_bib);
		dv_loc_bib.innerHTML = loc_bib;	
	}
	
	let bib_ot = gvar.biblang.curr_LOC;
	let bib_nt = gvar.biblang.curr_LOC;
	
	let conv_fn_ot = null;
	let conv_fn_nt = null;
	if(rxi_val == "OT"){
		bib_ot = gvar.biblang.curr_OT;
		if((otxt == "MAY") || (otxt == "MIN")){
			conv_fn_ot = verse_to_hebrew;
		}
		if(bib_ot == "LXX"){
			if(otxt == "MAY"){
				conv_fn_ot = verse_to_may_greek;
			}
			if(otxt == "MIN"){
				conv_fn_ot = verse_to_min_greek;
			}
		}
	}
	if(rxi_val == "NT"){
		bib_nt = gvar.biblang.curr_NT;
		if(otxt == "MAY"){
			conv_fn_nt = verse_to_may_greek;
		}
		if(otxt == "MIN"){
			conv_fn_nt = verse_to_min_greek;
		}
	}
	
	let dv_verses = null;
	if(! only_data){
		dv_verses = await clear_verses();

		if((dv_verses != null) && (all_vrs.length == 0)){
			dv_verses.innerHTML = gvar.all_msg.no_verses;
		}
		
		scroll_to_top(dv_verses);
	}

	gvar.biblang.prog_bar.part_name = gvar.all_msg.adding_verses;
	const tot_verses = all_vrs.length;
	

	if(DEBUG_FILL_VERSES){
		console.log("fill_verses. bib_ot=" + bib_ot);
		console.log("fill_verses. bib_nt=" + bib_nt);
	}
	
	let txta_bobj = null;
	
	gvar.biblang.pbar_sub_tot = all_vrs.length;
	gvar.biblang.pbar_sub_num = 0;
	inc_progress(false, false);
	let ii = 0;
	for(ii = 0; ii < all_vrs.length; ii++){
		inc_progress(true);
		const cod_vr = all_vrs[ii];
		const bibobj = vid_to_bibobj(cod_vr);
		all_bibobj.push(bibobj);
		
		let dv_ver = null;
		if(! only_data){
			dv_ver = document.getElementById(bibobj.id_dv_ver);
			if(dv_ver != null){
				console.error("dv_ver != null");
				continue;
			}
			dv_ver = document.createElement("div");
			dv_ver.id = bibobj.id_dv_ver;
			dv_ver.innerHTML = bibobj.id_dv_ver;
			dv_verses.appendChild(dv_ver);
		}
		
		bibobj.ui_idx = ii;
		bibobj.bible = bib_ot;
		let conv_fn = conv_fn_ot;
		if(bibobj.book > 39){
			bibobj.bible = bib_nt;
			conv_fn = conv_fn_nt;
		}
		if(conv_fn != null){
			bibobj.conv_fn = conv_fn;
			bibobj.pre_conv_fn = conv_fn;
		}
		
		fill_bibobj_cit_and_ref(bibobj);
		await fill_bibobj_vtxt(bibobj);
		
		add_ui_bibobj(bibobj, dv_ver, bl_obj)		
		await calc_vtxt_next_presentation(bibobj, bl_obj);
		
		if(gvar.biblang.txta_verse == cod_vr){
			txta_bobj = bibobj;
		}		
	}
	
	if(! only_data){
		dv_verses.all_bibobj = all_bibobj;

		const dv_end_vrs = document.createElement("div");
		dv_end_vrs.classList.add("end_of_verses");
		dv_verses.appendChild(dv_end_vrs);
	}
	
	await fill_sdefs(bl_obj);
	await open_txta_verse(txta_bobj, bl_obj);
	
	return all_bibobj;
}

async function open_txta_verse(bibobj, bl_obj){
	if(bl_obj.fill_only_data){
		return;
	}
	if(bibobj == null){
		return;
	}
	// gvar.biblang.txta_rx
	const dv_txt_id = bibobj.id_dv_ver + SUF_VERSE_TXT;
	const dv_txt = document.getElementById(dv_txt_id);
	await toggle_text_analysis(dv_txt, bibobj, bl_obj);
	const dv_verses = document.getElementById(id_verses);
	scroll_to_top(dv_txt, dv_verses);
	scroll_to_top(dv_verses);
}

function open_manual(){
	const m_href = `https://github.com/sebiblia/sebiblia.github.io?tab=readme-ov-file#manual-de-sebibliagithubio`;
	window.open(m_href, '_blank');
}

function init_history(){
	gvar.biblang.history = [];
	const dv_hist = document.getElementById(id_history);
	if(dv_hist != null){
		toggle_history_info("keep");
	}
	toggle_show_message(gvar.all_msg.history_inited);
}

function start_click(dv_tgt){
	dv_tgt.addEventListener('mousedown', () => {
		dv_tgt.classList.remove("is_top_button");
		dv_tgt.classList.add("is_top_button_clicked");		
		console.log("mousedown");
	});
	dv_tgt.addEventListener('touchstart', () => {
		dv_tgt.classList.remove("is_top_button");
		dv_tgt.classList.add("is_top_button_clicked");
	});
}

function end_click(dv_tgt){
	dv_tgt.addEventListener('mouseup', () => {
		dv_tgt.classList.remove("is_top_button_clicked");
		dv_tgt.classList.add("is_top_button");
		console.log("mouseup");
	});
	dv_tgt.addEventListener('touchend', () => {
		dv_tgt.classList.remove("is_top_button_clicked");
		dv_tgt.classList.add("is_top_button");
	});
}

function check_top_button(dv_tgt, id_ope){
}

function toggle_pop_menu(){
	if((gvar != null) && gvar.skip_click){ return; }
	const dv_pop_sec = document.getElementById("id_pop_opt_sec");

	let dv_pop_men = null;
	dv_pop_men = get_new_dv_under(dv_pop_sec, id_pop_menu_sele);
	if(dv_pop_men == null){
		if(DEBUG_POP_MENU){ console.log("toggle_pop_menu OFF"); }
		return;
	}
	
	const pop_butt_cls = ["exam", "is_block", "big_item", "is_top_button"];

	let op = document.createElement("div");
	op.id = id_butt_history;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.history;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_history_info();
		scroll_to_top(document.getElementById(id_history));
	});
	dv_pop_men.appendChild(op);
	toggle_button(id_history, id_butt_history);
	
	op = document.createElement("div");
	op.id = id_butt_books;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.books;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_books_info();
		scroll_to_top(document.getElementById(id_books));
	});
	dv_pop_men.appendChild(op);
	toggle_button(id_books, id_butt_books);
	
	op = document.createElement("div");
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.copy_link;
	op.addEventListener('click', async () => {
		if((gvar != null) && gvar.skip_click){ return; }
		get_href();
	});
	start_click(op);
	end_click(op);
	dv_pop_men.appendChild(op);
	
	op = document.createElement("div");
	op.id = id_butt_examples;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.examples;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_lang_examples(gvar.examples);
		scroll_to_top(document.getElementById(id_examples));
	});
	dv_pop_men.appendChild(op);
	toggle_button(id_examples, id_butt_examples);
	
	op = document.createElement("div");
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.manual;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		open_manual();
	});
	dv_pop_men.appendChild(op);
	
	op = document.createElement("div");
	op.id = id_butt_variables;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.variables;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_variables_info();
		scroll_to_top(document.getElementById(id_variables));
	});
	dv_pop_men.appendChild(op);
	toggle_button(id_variables, id_butt_variables);
	
	op = document.createElement("div");
	op.id = id_butt_debug;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.debug;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_dbg_info();
		scroll_to_top(document.getElementById(id_dbg_data));
	});
	dv_pop_men.appendChild(op);
	toggle_button(id_dbg_data, id_butt_debug);
	
	op = document.createElement("div");
	op.id = id_butt_show_link;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.show_link;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_show_link();
		scroll_to_top(document.getElementById(id_show_link));
	});
	dv_pop_men.appendChild(op);
	toggle_button(id_show_link, id_butt_show_link);

	op = document.createElement("div");
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.save_result;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		save_result();
	});
	start_click(op);
	end_click(op);
	dv_pop_men.appendChild(op);
	
	op = document.createElement("div");
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.save_history;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		save_history();
	});
	start_click(op);
	end_click(op);
	dv_pop_men.appendChild(op);
	
	op = document.createElement("div");
	op.id = id_butt_load_history;
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.load_history;
	bind_reader_history_file(op);

	dv_pop_men.appendChild(op);
	toggle_button(id_load_history, id_butt_load_history);
	
	op = document.createElement("div");
	op.classList.add(...pop_butt_cls);
	op.innerHTML = gvar.all_msg.reset_history;
	op.addEventListener('click', () => {
		if((gvar != null) && gvar.skip_click){ return; }
		init_history();
	});
	start_click(op);
	end_click(op);
	dv_pop_men.appendChild(op);

	
	if(WITH_AUX_BUTTON){
		op = document.createElement("div");
		op.classList.add(...pop_butt_cls);
		op.innerHTML = "EXAMPLES_TO_HISTORY";
		op.addEventListener('click', () => {
			if((gvar != null) && gvar.skip_click){ return; }
			gvar.biblang.history = gvar.examples;
			const dv_hist = document.getElementById(id_history);
			if(dv_hist != null){
				toggle_history_info("keep");
			}			
		});
		dv_pop_men.appendChild(op);
	}
	
	scroll_to_top(dv_pop_men);
}

function get_his_item_htm(itm){
	if(itm.comment == null){
		return itm.expr;
	}
	let htm = `<span class="is_example_expr">${itm.expr}</span><span class="is_example_title">${itm.comment}</span>`;
	return htm;
}

function toggle_button(id_oper_dv, id_butt){
	const dv_butt = document.getElementById(id_butt);
	if(dv_butt != null){
		const dv_ope = document.getElementById(id_oper_dv);
		if(dv_ope == null){
			dv_butt.classList.remove("is_top_button_on");
			dv_butt.classList.add("is_top_button");
		} else {
			dv_butt.classList.remove("is_top_button");
			dv_butt.classList.add("is_top_button_on");
		}
	}
}

function toggle_history_info(toggle_op){
	if(toggle_op == null){ toggle_op = "force"; }
	const dv_expr = document.getElementById(id_expression);

	let his_vals = gvar.biblang.history.map((itm) => get_his_item_htm(itm));
	his_vals.reverse();
	const lng_his = gvar.biblang.history.length;

	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		const idx_his = lng_his - idx_sel - 1;
		dv_expr.value = gvar.biblang.history[idx_his].expr;
		const conf = gvar.biblang.history[idx_his].conf;
		await do_select(conf);
		//dv_ops.remove();
	}
	let right_clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		const idx_his = lng_his - idx_sel - 1;
		const opt_id = get_opt_id(id_history, idx_sel);
		const dv_opt = document.getElementById(opt_id);
		
		await toggle_history_opers(dv_ops, dv_opt, idx_his); // id_his_opers
	}
	if(his_vals.length == 0){
		his_vals = ["NO DATA TO SHOW. Do a search first."];
		clk_fn = null;
	}
	const cls_men = ["aux_item", "has_border"];
	const cls_itm = [];
	const dv_select = document.getElementById(id_select);
	const dv_to_scroll = null;
	const dv_ope = toggle_select_option(dv_select, id_history, his_vals, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op, right_clk_fn);
	toggle_button(id_history, id_butt_history);
}

function toggle_history_opers(pnt_dv_ops, pnt_dv_opt, pnt_idx_sel){
	const his_opers = gvar.history_ops; // ["add", "delete"];
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		if(idx_sel == 0){
			const expr = gvar.biblang.history[pnt_idx_sel].expr;
			add_to_expr(expr);
			dv_ops.remove();
		}
		else if(idx_sel == 1){
			gvar.biblang.history.splice(pnt_idx_sel, 1);
			if(pnt_idx_sel < gvar.biblang.his_idx_pop){
				gvar.biblang.his_idx_pop--;
			}
			if((gvar.biblang.history.length - 1) < gvar.biblang.his_idx_pop){
				gvar.biblang.his_idx_pop = null;
			}
			toggle_history_info("keep");
			dv_ops.remove();
		}
		else if(idx_sel == 2){
			toggle_add_comment(pnt_idx_sel);
		}
	}
	const cls_men = ["aux_item"];
	const cls_itm = ["is_option"];
	const dv_to_scroll = "relative";
	toggle_select_option(pnt_dv_opt, id_his_opers, his_opers, clk_fn, cls_men, cls_itm, dv_to_scroll);
}

function toggle_variables_info(toggle_op){
	if(toggle_op == null){ toggle_op = "force"; }
	const dv_expr = document.getElementById(id_expression);
	let vars = gvar.biblang.all_user_vars;
	let all_op = null;
	if(vars != null){
		all_op = Object.keys(vars);
	}
	if(all_op == null){
		all_op = ["THERE_ARE_NO_CALCULATED_VARIABLES"];
	}
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		add_to_expr(val_sel);
	}
	const cls_men = ["aux_item", "has_border"];
	const cls_itm = ["is_option"];
	const dv_select = document.getElementById(id_select);
	const dv_to_scroll = null;
	const dv_ope = toggle_select_option(dv_select, id_variables, all_op, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	toggle_button(id_variables, id_butt_variables);
}

function toggle_books_info(toggle_op){
	if(toggle_op == null){ toggle_op = "force"; }
	const dv_expr = document.getElementById(id_expression);
	let abbr = Object.values(gvar.num2abbr);
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		add_to_expr(val_sel);
	}
	const cls_men = ["aux_item", "has_border"];
	const cls_itm = ["is_option"];
	const dv_select = document.getElementById(id_select);
	const dv_ope = toggle_select_option(dv_select, id_books, abbr, clk_fn, cls_men, cls_itm, null, toggle_op);
	toggle_button(id_books, id_butt_books);
}

function toggle_dbg_info(toggle_op){
	if(toggle_op == null){ toggle_op = "force"; }
	let log = gvar.biblang.dbg_log;
	let clk_fn = null;
	if(log.length == 0){
		log = [`NO DATA TO SHOW. Run a command.`];
	}
	const cls_men = ["aux_item", "has_border"];
	const cls_itm = [];
	const dv_select = document.getElementById(id_select);
	const dv_to_scroll = null;
	const dv_ope = toggle_select_option(dv_select, id_dbg_data, log, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	toggle_button(id_dbg_data, id_butt_debug);
}

function close_pop_menu() {
	let dv_pop_men = document.getElementById(id_pop_menu_sele);
	if(dv_pop_men != null){ dv_pop_men.remove(); }
}

function read_storage_state(){
	let state_str = window.localStorage.getItem(STORAGE_STATE_ID);
	let stat = {};
	if(state_str != null){
		stat = JSON.parse(state_str);
		if(DEBUG_PERSISTANCE){
			console.log("READ_STATE");
			console.log(stat);
		}
		if(stat.ui_conf != null){
			set_ui_conf(stat.ui_conf);
			set_biblang_conf(stat.ui_conf);
		}
		if(stat.hist != null){
			if(gvar.biblang == null){ gvar.biblang = {}; } 
			gvar.biblang.history = stat.hist;
			//gvar.biblang.his_idx_pop = stat.hist.length - 1;
			gvar.biblang.his_idx_pop = null;
		}
		if(stat.modu_bibs != null){
			gvar.modu_bibs = stat.modu_bibs;
		}
		if(stat.sw_hashes != null){
			gvar.sw_hashes = stat.sw_hashes;
		}
	}
}

function write_storage_state(){
	let stat = {};
	if(gvar.sw_hashes != null){
		stat.sw_hashes = gvar.sw_hashes;
	}
	if(gvar.modu_bibs != null){
		console.log(`write_storage_state. SAVING gvar.modu_bibs`);
		console.log(gvar.modu_bibs);
		stat.modu_bibs = gvar.modu_bibs;
	}
	if(gvar.biblang.history != null){
		stat.hist = gvar.biblang.history;
	}
	stat.ui_conf = get_ui_conf();
	if(DEBUG_PERSISTANCE){
		console.log("WRITING_STATE");
		console.log(stat);
	}
	window.localStorage.setItem(STORAGE_STATE_ID, JSON.stringify(stat));
}

function refresh_text_analysis(){
	const dv_ana = document.getElementById(id_grid_text_analysis);
	if(dv_ana == null){
		return;
	}
	const dv_txt = dv_ana.dv_txt;
	const bibobj = dv_ana.bibobj;
	const bl_obj = dv_ana.bl_obj;

	const dv_tra_txt = document.getElementById(id_tra_txt);
	bibobj.dict = dv_tra_txt.innerHTML.trim();
	
	fill_strong_parts(bibobj);
	
	get_text_analysis(bibobj, bl_obj).then((full_ana) => {
		dv_ana.innerHTML = "";
		
		if(DEBUG_TEXT_ANA){
			console.log("TEXT_ANALYSIS_OF " + dv_txt.id);
			console.log(bibobj);
			console.log(full_ana);
		}
		if(gvar.dbg_biblang){
			toggle_dbg_info("keep");
		}
		
		const toks = full_ana.ana;
		let ii = 0;
		for(; ii < toks.length; ii++){
			const tok = toks[ii];
			add_text_analysis_word(dv_ana, bibobj, tok);
			add_all_added(dv_ana, bibobj, tok);
		}
	});
}

async function toggle_text_analysis(dv_txt, bibobj, bl_obj){
	
	var dv_ana = get_new_dv_under(dv_txt, id_grid_text_analysis);
	if(dv_ana == null){
		gvar.id_load_file_caller = id_select;
		return;
	}
	gvar.id_load_file_caller = bibobj.id_dv_ver;

	dv_ana.when_remove_fn = () => {
		set_orig_txt(bibobj);
	};
	dv_ana.classList.add("grid_txt_analysis", "grid_txt_columns");
	let cls = "is_match_ot";
	if(bibobj.book >= 40){
		cls = "is_match_nt";
	}
	dv_ana.classList.add(cls);
	dv_ana.dv_txt = dv_txt;
	dv_ana.bibobj = bibobj;
	dv_ana.bl_obj = bl_obj;

	fill_LOCx_scods(bibobj, bl_obj);
	
	refresh_text_analysis();
}

function turn_off_prv_tok_items(bibobj){
	if(bibobj.prv_tok_t3 != null){
		const cls_on_t3 = "is_sel_scod";
		bibobj.prv_tok_t3.classList.remove(cls_on_t3);
		bibobj.prv_tok_t3 = null;
	}
	if(bibobj.prv_tok_t5 != null){
		const cls_on_t5 = "is_sel_scod";
		bibobj.prv_tok_t5.classList.remove(cls_on_t5);
		bibobj.prv_tok_t5 = null;
	}
}

function add_text_analysis_word(dv_ana, bibobj, tok, is_added){
	let cri = "";
	let wd_id = tok.id;
	const ocus_rx = get_matches_txta_rx(wd_id);
	if(bibobj.conv_fn != null){
		cri = bibobj.conv_fn(wd_id);
	}
	if(ocus_rx != null){
		const tg1 = insert_all_tags(wd_id, ocus_rx, "is_match_txta", bibobj);
		const tg2 = insert_all_tags(cri, ocus_rx, "is_match_txta", bibobj);
		wd_id = tg1.txt;
		cri = tg2.txt;
	}
	let bib_cri = bibobj.cri_txt;
	let is_deleted = false;
	if(! tok.comm && ! is_added && (bib_cri != "LXX")){
		bib_cri = "BH";
		is_deleted = true;
	}
	if((bibobj.LOCX_scods != null) && (bibobj.LOCX_scods[tok.sco])){
		tok.is_cand_scod = true;
	}
	
	const t1 = add_tok_item(dv_ana, 1, cri, is_added, is_deleted);
	const t2 = add_tok_item(dv_ana, "auto", wd_id, is_added, is_deleted, true);
	const t3 = add_tok_item(dv_ana, "auto", tok.sco, is_added, is_deleted, false, tok.sel_scod);
	const t4 = add_tok_item(dv_ana, "auto", bib_cri, is_added, is_deleted, true);
	if(is_added){ t4.classList.add("txt_added_right"); }
	
	const t5 = add_tok_tra(dv_ana, tok);
	
	t1.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		const dv_togg = toggle_asc_id_menu(t5, bibobj, tok);
		if(dv_togg != null){
			t1.classList.add("is_sel_scod");
			dv_togg.when_remove_fn = () => {
				t1.classList.remove("is_sel_scod");
			};
		}
	});
	t2.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		const dv_togg = toggle_asc_id_menu(t5, bibobj, tok);
		if(dv_togg != null){
			t2.classList.add("is_sel_scod");
			dv_togg.when_remove_fn = () => {
				t2.classList.remove("is_sel_scod");
			};
		}
	});		
	t3.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		const dv_togg = toggle_scod_menu(t5, bibobj, tok);
		turn_off_prv_tok_items(bibobj);
		const cls_on_t3 = "is_sel_scod";
		const is_on = t3.classList.contains(cls_on_t3);
		if(! is_on && (dv_togg != null)){
			turn_on_scod(bibobj, tok);
			t3.classList.add(cls_on_t3);
			bibobj.prv_tok_t3 = t3;
		} else {
			set_orig_txt(bibobj);
			t3.classList.remove(cls_on_t3);
			bibobj.prv_tok_t3 = null;
		}
	});

	t5.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		if(t5 != bibobj.prv_tok_t5){
			turn_off_prv_tok_items(bibobj);
		}
		const cls_on_t5 = "is_sel_scod";
		const is_on = t5.classList.contains(cls_on_t5);
		if(is_on){
			set_orig_txt(bibobj);
			t5.classList.remove(cls_on_t5);
		} else {
			turn_on_scod(bibobj, tok);
			t5.classList.add(cls_on_t5);
			bibobj.prv_tok_t5 = t5;
		}
	});

}

function add_all_added(dv_ana, bibobj, tok){
	const added = tok.added;
	if(added == null){
		return;
	}
	let ii = 0;
	for(; ii < added.length; ii++){
		const obj = added[ii];
		if(obj.idx1 != null){
			add_text_analysis_word(dv_ana, bibobj, obj, true);
		}
	}
}

function add_tok_item(dv_ana, col, htm, is_added, is_deleted, is_optional, sel_itm){
	const dv_itm = document.createElement("div");
	dv_itm.classList.add("txt_ana_item");
	if(is_added){
		dv_itm.classList.add("txt_ana_added_item");
		if(col == 1){
			dv_itm.classList.add("txt_added_left");
		}
	}
	if(is_deleted){
		dv_itm.classList.add("txt_ana_deleted_item");
	}
	if(sel_itm){
		dv_itm.classList.add("is_match_scod");
	}
	if(is_optional){
		dv_itm.classList.add("txt_optional_item");
	}
	dv_itm.style.gridColumnStart = col;
	dv_itm.style.gridColumnEnd = col;
	dv_itm.innerHTML = "";
	if(htm != null){
		dv_itm.innerHTML = htm;
	}
	dv_ana.appendChild(dv_itm);
	return dv_itm;
}

function add_tok_tra(dv_ana, tok){
	const dv_itm = document.createElement("div");
	dv_itm.classList.add("txt_ana_item");
	if(tok.dict != null){
		dv_itm.classList.add("is_match_dic");
		/*
		const cls = gvar.tra_class[tok.dict];
		if(cls != null){
			dv_itm.classList.add(cls);
		}*/
	}
	if(tok.is_cand_scod){
		dv_itm.classList.add("is_cand_scod");
	}
	dv_itm.style.gridColumnStart = "auto";
	dv_itm.style.gridColumnEnd = "auto";
	dv_itm.innerHTML = "";
	if(tok.tra != null){
		dv_itm.innerHTML = tok.tra;
	}
	dv_ana.appendChild(dv_itm);
	return dv_itm;
}

function toggle_asc_id_menu(dv_up, bibobj, tok){
	const dv_expr = document.getElementById(id_expression);
	const ops = gvar.tok_ops_asc_id; // ["exact", "partial", "add"];
	ops[0] = tok.id;
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		let the_expr = null;
		let out = "ot";
		if(bibobj.book >= 40){
			out = "nt";
		}
		if(idx_sel == 0){
			the_expr = `=${out} ; :${out} ; /(^|\\s)${tok.id}(\\s|$)/`;
		}
		if(idx_sel == 1){
			the_expr = `=${out} ; :${out} ; /${tok.id}/`;
		}
		if(idx_sel == 2){
			add_to_expr(tok.id);
		}
		if(the_expr != null){
			dv_expr.value = the_expr;
			if(idx_sel != 2){
				await do_select();
			}
		}
		
		if(dv_ops.when_remove_fn != null){ dv_ops.when_remove_fn(); }
		dv_ops.remove();
		scroll_to_top(dv_expr);
	}
	const cls_men = ["aux_item"];
	const cls_itm = ["is_option"];
	const dv_to_scroll = null;
	const toggle_op = null;
	const dv_togg = toggle_select_option(dv_up, id_menu_tok, ops, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	return dv_togg;
}

function end_tok_menu(dv_ops, dv_expr){
	if(dv_ops.when_remove_fn != null){ dv_ops.when_remove_fn(); }
	dv_ops.remove();
	scroll_to_top(dv_expr);
}

function toggle_scod_menu(dv_up, bibobj, tok){
	const scod = tok.sco;
	if(scod.length == 0){
		return null;
	}
	const id_tggl_menu = id_menu_tok;
	const dv_expr = document.getElementById(id_expression);
	const ops = gvar.tok_ops_scod; // ["select", "add", "biblehub"];
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		let the_expr = null;
		const opt_id = get_opt_id(id_tggl_menu, idx_sel);
		gvar.id_load_file_caller = opt_id;
		if(idx_sel == 0){
			dv_expr.value = scod;
			await do_select();
			end_tok_menu(dv_ops, dv_expr);
		}
		if(idx_sel == 1){
			add_to_expr(scod);
			end_tok_menu(dv_ops, dv_expr);
		}
		if(idx_sel == 2){
			// go to biblehub
			const href_sco = make_strong_ref(scod);
			window.open(href_sco, '_blank');
			end_tok_menu(dv_ops, dv_expr);
		}
		if(idx_sel == 3){
			//gvar.id_load_file_caller = id_tggl_menu;
			const roots = await get_scode_roots(scod);
			if(DEBUG_SCODS){
				console.log("get_scode_roots");
				console.log(roots);
			}
			let subops = ["HAS NO ROOT"];
			if((roots != null) && (roots.length > 0)){
				subops = roots.split(" ");
			}
			toggle_scod_subops(dv_ops, scod, id_tggl_menu, idx_sel, subops);
		}
		if(idx_sel == 4){
			//gvar.id_load_file_caller = id_tggl_menu;
			const mutus = await get_scode_mutus(scod);
			if(DEBUG_SCODS){
				console.log("get_scode_mutus");
				console.log(mutus);
			}
			let subops = ["HAS NO MUTUAL"];
			if((mutus != null) && (mutus.length > 0)){
				subops = mutus.split(" ");
			}
			toggle_scod_subops(dv_ops, scod, id_tggl_menu, idx_sel, subops);
		}
		if(idx_sel == 5){
			const dv_opt = document.getElementById(opt_id);
			
			await toggle_occurs(dv_ops, dv_opt, scod);
		}		
	}
	const cls_men = ["aux_item"];
	const cls_itm = ["is_option"];
	const dv_to_scroll = null;
	const toggle_op = null;
	const dv_togg = toggle_select_option(dv_up, id_tggl_menu, ops, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	if(dv_togg != null){
		gvar.id_load_file_caller = id_tggl_menu;
	} else {
		gvar.id_load_file_caller = id_select;
	}
	return dv_togg;
}

function cmp_ocurrence(oc1, oc2){
	const dd = (oc1.idx - oc2.idx);
	if(dd != 0){ return dd; }
	
	const l1 = oc1.lng;
	const l2 = oc2.lng;
	return (l2 - l1);
}

function insert_tag(htm, pos, tag){
	if(pos < htm.lpos){
		return;
	}
	const idx = pos + htm.disp;
	if((idx < 0) || (idx > htm.txt.length)){
		return;
	}
	//htm.txt = htm.txt.slice(0, idx) + tag + htm.txt.slice(idx);
	htm.txt = htm.txt.substring(0, idx) + tag + htm.txt.substring(idx);
	htm.disp += tag.length;
	htm.lpos = pos;
}

function insert_all_tags(vs_txt, vs_ocu, cls, bibobj){
	const bk_num = bibobj.book;
	vs_ocu.sort(cmp_ocurrence); 	// IMPORTANTISIMO. No quitar. Evita errores en insert_tag.

	const ini_tag = `<span class="${cls}">`;
	const ini_ot = `<span class="is_match_ot">`;
	const ini_nt = `<span class="is_match_nt">`;
	const end_tag = `</span>`;
	
	let htm = { txt: vs_txt, disp: 0, lpos: 0, };
	let ii = 0;
	if(DEBUG_INSERT_TAGS){ console.log("insert_all_tags. vs_ocu="); console.log(vs_ocu); }
	if(DEBUG_INSERT_TAGS){ console.log(`insert_all_tags. vs_txt=${vs_txt}`); }

	for(; ii < vs_ocu.length; ii++){
		const ocu = vs_ocu[ii];
		if(ocu.lng < 1){ continue; }

		if(DEBUG_INSERT_TAGS){
			const osub = vs_txt.substring(ocu.idx, ocu.idx+ocu.lng);
			console.log(`insert_all_tags. idx=${ocu.idx} lng=${ocu.lng} txt_ocu='${osub}'`);
		}

		let ini_tg = ini_tag;
		if(ocu.is_stg){ 
			if(bk_num > 39){
				ini_tg = ini_nt;
			} else {
				ini_tg = ini_ot;
			}
		}
		if(ocu.fmt != null){
			const din_class = calc_din_class(ocu.fmt, cls);
			ini_tg = `<span class="${din_class}">`;
		}
		insert_tag(htm, ocu.idx, ini_tg);
		const end_pos = ocu.idx + ocu.lng;
		insert_tag(htm, end_pos, end_tag);
	}
	
	if(DEBUG_INSERT_TAGS && (htm.txt != vs_txt)){ console.log("insert_all_tags. HTM="); console.log(htm); /*console.trace();*/ }
	
	return htm;
}

function get_bibobj_ocus(bibobj, bl_obj){
	if(bl_obj.all_ocu == null){	return null; }
	if(bibobj.bible == null){ return null; }
	let bib = bibobj.bible;

	if(bl_obj.all_ocu[bib] == null){
		bib += "i";
		if(bl_obj.all_ocu[bib] == null){ return null; }
	}

	const vs_id = bibobj.ocus_vs_id;
	if(bl_obj.all_ocu[bib][vs_id] == null){ return null; }

	const vs_ocu = bl_obj.all_ocu[bib][vs_id];
	return vs_ocu;
}

function set_css_matches(vs_txt, bibobj, bl_obj){
	if(vs_txt == null){	return vs_txt; }
	if(DEBUG_SET_CSS){
		console.log(`set_css_matches. vs_txt=${vs_txt}`);
	}
	const vs_ocu = get_bibobj_ocus(bibobj, bl_obj);
	if(vs_ocu == null){
		return vs_txt;
	}

	const cls = "is_match_rx";
	const htm = insert_all_tags(vs_txt, vs_ocu, cls, bibobj);
	return htm.txt;	
}

async function go_prev_scod(scod){
	const dv_expr = document.getElementById(id_expression);
	const prv = await get_prev_scode(scod);
	dv_expr.value = prv;
	await do_select();
}

async function go_next_scod(scod){
	const dv_expr = document.getElementById(id_expression);
	const nxt = await get_next_scode(scod);
	dv_expr.value = nxt;
	await do_select();
}

function toggle_scod_actions(dv_def, scod){
	const id_menu = id_menu_scod_def;
		
	const ops = gvar.ops_def_scod; // ["prv", "nxt", "roots", "mutual", "occurrences", "find", "add", biblehub_abbr]
	const dv_expr = document.getElementById(id_expression);
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		let the_expr = null;
		const opt_id = get_opt_id(id_menu, idx_sel);
		gvar.id_load_file_caller = opt_id;
		if(idx_sel == 0){
			await go_prev_scod(scod);
			//const prv = await get_prev_scode(scod);
			//dv_expr.value = prv;
			//await do_select();
		}
		if(idx_sel == 1){
			await go_next_scod(scod);
			//const nxt = await get_next_scode(scod);
			//dv_expr.value = nxt;
			//await do_select();
		}
		if(idx_sel == 2){
			//gvar.id_load_file_caller = id_menu;
			const roots = await get_scode_roots(scod);
			if(DEBUG_SCODS){
				console.log("get_scode_roots");
				console.log(roots);
			}
			let subops = ["HAS NO ROOT"];
			if((roots != null) && (roots.length > 0)){
				subops = roots.split(" ");
			}
			toggle_scod_subops(dv_ops, scod, id_menu, idx_sel, subops);
		}
		if(idx_sel == 3){
			//gvar.id_load_file_caller = id_menu;
			const mutus = await get_scode_mutus(scod);
			if(DEBUG_SCODS){
				console.log("get_scode_mutus");
				console.log(mutus);
			}
			let subops = ["HAS NO MUTUAL"];
			if((mutus != null) && (mutus.length > 0)){
				subops = mutus.split(" ");
			}
			toggle_scod_subops(dv_ops, scod, id_menu, idx_sel, subops);
		}
		if(idx_sel == 4){
			//const opt_id = get_opt_id(id_menu, idx_sel);
			const dv_opt = document.getElementById(opt_id);
			
			await toggle_occurs(dv_ops, dv_opt, scod);
		}
		if(idx_sel == 5){
			dv_expr.value = scod;
			await do_select();
		}
		if(idx_sel == 6){
			add_to_expr(scod);
		}
		if(idx_sel == 7){
			const href_sco = make_strong_ref(scod);
			window.open(href_sco, '_blank');
			
			if(dv_ops.when_remove_fn != null){ dv_ops.when_remove_fn(); }
			dv_ops.remove();
		}
	}
	const cls_men = ["aux_item"];
	const cls_itm = ["is_option"];
	const dv_to_scroll = null;
	const toggle_op = null;
	const dv_scod_acts = toggle_select_option(dv_def, id_menu, ops, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	if(dv_scod_acts != null){
		dv_scod_acts.when_remove_fn = () => {
			const dv_def = document.getElementById(id_full_scod_def);
			if(dv_def != null){
				dv_def.remove();
			}
		};
	}
	return dv_scod_acts;
}

function toggle_scod_subops(dv_parent_ops, scod, id_menu, idx_selec, sub_ops){
	const opt_id = get_opt_id(id_menu, idx_selec);
	const dv_opt = document.getElementById(opt_id);
	
	const dv_expr = document.getElementById(id_expression);
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		dv_expr.value = val_sel;
		await do_select();
		
		if(dv_ops.when_remove_fn != null){ dv_ops.when_remove_fn(); }
		dv_ops.remove();
		dv_parent_ops.remove();
	}
	const cls_men = ["aux_item"];
	const cls_itm = ["is_option"];
	const dv_to_scroll = null;
	const toggle_op = null;
	toggle_select_option(dv_opt, id_submenu_scods, sub_ops, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
}

function get_ocu_options(all_ocus){
	const ops = [];
	const ocu_ents = Object.entries(all_ocus);
	const sor_ocu = ocu_ents.sort((aa, bb) => (bb[1] - aa[1]));
	const tot = ocu_ents.reduce((acum, subarr) => acum + subarr[1], 0);
	
	let ii = 0;
	for(; ii < sor_ocu.length; ii++) {		
		const ent = sor_ocu[ii];
		const pct = (ent[1] / tot) * 100;
		const fpct = pct.toFixed(2);
		
		const ocu = "'" + ent[0] + "' " + ent[1] + " (" + fpct + " %)";
		ops.push(ocu);
	}
	return ops;
}

async function toggle_occurs(dv_parent_ops, dv_opt, scod){
	const loc_bib = gvar.biblang.curr_LOC;
	const sloc_bib = loc_to_sloc[loc_bib];
	const lang = gvar.bib_lang[loc_bib];

	const all_ocus = await get_socus_text(scod);
	const sub_ops = get_socus_options(scod, all_ocus);
	
	const dv_expr = document.getElementById(id_expression);
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		const mm = val_sel.match(/'([^']*)'/);
		let txt = "";
		if(mm){
			const bslash = "\\";
			//
			//(?:$|[${bslash}s.,;:!?¿¡'"()]+)
			//const mm2 = `${mm[1].trim()}`;
			const mm2 = `(?:^|[${bslash}s.,;:!?¿¡'"()]+)${mm[1].trim()} `;
			const reg_ex = 	mm2.replace(/\s+/g, `[${bslash}s.,;:!?¿¡'"()<]+`);

			//txt = ` & /${reg_ex}/`;
			txt = ` & /${reg_ex}${scod}_>/`;
		}
		
		//dv_expr.value = `.${sloc_bib} ; ${scod}${txt} & (:loc ; /${scod}/)`;
		dv_expr.value = `.${sloc_bib} ; ${scod}${txt}`;
		await do_select();
		
		if(dv_ops.when_remove_fn != null){ dv_ops.when_remove_fn(); }
		dv_ops.remove();
		dv_parent_ops.remove();
	}
	const cls_men = ["aux_item", "has_border"];
	const cls_itm = [];
	const dv_to_scroll = null;
	const toggle_op = null;
	toggle_select_option(dv_opt, id_submenu_scods, sub_ops, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
}

function add_to_expr(cad){
	const dv_expr = document.getElementById(id_expression);
	//const has_foc = (document.activeElement === dv_expr);
	const pos = dv_expr.selectionStart;
	if(pos >= 0){
		const txt = dv_expr.value;
		dv_expr.value = txt.substring(0, pos) + cad + txt.substring(pos);
		dv_expr.focus();
		dv_expr.scrollIntoView({ behavior: 'smooth'});
		const pos2 = pos + cad.length;
		dv_expr.setSelectionRange(pos2, pos2);
		return;
	}
	dv_expr.value += cad;
}

async function select_disp(bibobj, num){
	const vr = [bibobj.book, bibobj.chapter, bibobj.verse];
	const fst = verse_disp(vr, -num);
	const lst = verse_disp(vr, num);
	const expr = `${fst[0]}:${fst[1]}:${fst[2]} :: ${lst[0]}:${lst[1]}:${lst[2]}`;
	const dv_expr = document.getElementById(id_expression);
	dv_expr.value = expr;
	await do_select();
	
	const dv_verses = document.getElementById(id_verses);
	const dv_vr = document.getElementById(bibobj.id_dv_ver);
	scroll_to_top(dv_vr, dv_verses);
	scroll_to_top(dv_verses);
}

function add_ui_disp(dv_ver, bibobj, disp, htm, butt_classes){
	let dv_itm = null;
	dv_itm = document.createElement("div");
	dv_itm.classList.add(...butt_classes);
	dv_itm.innerHTML = htm;
	dv_itm.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		await select_disp(bibobj, disp);
	});		
	dv_ver.appendChild(dv_itm);
}

function add_ui_bibobj(bibobj, dv_ver, bl_obj){
	if(bl_obj.fill_only_data){
		return;
	}
	if(dv_ver == null){
		return;
	}
	
	const vhref = bibobj.href_bh;
	let vcit = "INVALID_BIBLE_CITATION";
	if(bibobj.vcit != null){
		vcit = `${bibobj.vcit}`;
	}
	
	const butt_classes = ["is_verse_oper"];
	
	dv_ver.innerHTML = "";
	let dv_itm = null;
	
	dv_itm = document.createElement("div");
	dv_itm.classList.add("is_verse_cit");
	dv_itm.innerHTML = vcit;
	dv_itm.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		const dv_expr = document.getElementById(id_expression);
		dv_expr.value = vcit;
		await do_select();
	});		
	dv_ver.appendChild(dv_itm);	
	
	add_ui_disp(dv_ver, bibobj, 20, "20", butt_classes);
	add_ui_disp(dv_ver, bibobj, 40, "40", butt_classes);

	dv_itm = document.createElement("div");
	dv_itm.classList.add(...butt_classes);
	dv_itm.innerHTML = gvar.add_abbr;
	dv_itm.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		add_to_expr(vcit);
	});		
	dv_ver.appendChild(dv_itm);	
	
	dv_itm = document.createElement("div");
	dv_itm.classList.add(...butt_classes);
	dv_itm.innerHTML = "refs";
	dv_itm.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		toggle_refs_menu(dv_itm, bibobj);
	});		
	dv_ver.appendChild(dv_itm);
	
	dv_itm = document.createElement("div");
	dv_itm.classList.add(...butt_classes);
	dv_itm.innerHTML = gvar.biblehub_abbr;
	dv_itm.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		window.open(vhref, '_blank');
	});		
	dv_ver.appendChild(dv_itm);

	const dv_pre = document.createElement("div");
	dv_pre.id = dv_ver.id + SUF_VERSE_PRE;
	dv_pre.classList.add(...butt_classes);
	dv_pre.innerHTML = "";
	dv_pre.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		if(DEBUG_CALC_NXT_PRESENT){
			bibobj.dbg_calc_nxt_pre = true;
		}
		await calc_vtxt_next_presentation(bibobj, bl_obj);
	});		
	dv_ver.appendChild(dv_pre);	

	const dv_txt = document.createElement("div");
	dv_txt.classList.add("bold_font");
	dv_txt.id = dv_ver.id + SUF_VERSE_TXT;
	dv_ver.appendChild(dv_txt);	
	dv_txt.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		await toggle_text_analysis(dv_txt, bibobj, bl_obj);
		const dv_verses = document.getElementById(id_verses);
		scroll_to_top(dv_txt, dv_verses);
		scroll_to_top(dv_verses);
	});
}

export function get_last_href(url_server){
	const his = gvar.biblang.history;
	if(his == null){
		const qr_href = url_server;
		return qr_href;
	}
	if(his.length == 0){
		const qr_href = url_server;
		return qr_href;
	}
	const last = his[his.length - 1];
	if(DEBUG_HREFS){ 
		console.log("get_search_href"); 
		console.log(JSON.stringify(last.conf)); 		
	}
	
	const mm = conf_to_mini(last.conf);
	const mm2 = encode_mini(mm);
	const enc_conf = encodeURIComponent(mm2);
	const enc_expr = encodeURIComponent(last.expr);
	const qr_href = `${url_server}?${GET_var_expr}=${enc_expr}&${GET_var_conf}=${enc_conf}`;
	return qr_href;
}

function get_search_href(){
	const loc = document.location;
	const url_serv = `${loc.origin}${loc.pathname}`;
	const qr_href = get_last_href(url_serv);
	
	console.log("get_search_href");
	console.log(qr_href);
	return qr_href;
}

function find_GET_parameter(prm_nm) {
	let result = null,
	tmp = [];
	const ss = location.search.substr(1);
	let sep = '&';
	if(ss.includes('&amp;')){
		sep = '&amp;';
	}
	ss.split(sep).forEach(function (item) {
			tmp = item.split("=");
			if(tmp[0] === prm_nm){ result = decodeURIComponent(tmp[1]); }
	});
	return result;
}

function set_search_from_url(){
	const expr = find_GET_parameter(GET_var_expr);
	if(expr == null){
		return null;
	}
	const mini = find_GET_parameter(GET_var_conf);
	if(mini == null){
		return null;
	}
	
	const mm = decode_mini(mini);
	const conf = mini_to_conf(mm);

	const dv_expr = document.getElementById(id_expression);
	dv_expr.value = expr;
	set_ui_conf(conf);
	set_biblang_conf(conf);
	
	return conf;
}

function get_href(){
	try{
		const hrf = get_search_href();
		if(hrf != null){
			navigator.clipboard.writeText(hrf);
		}
	} catch(err){
		console.error("Cannot get_href", err);
	}
}

function start_biblang_command(){
	let dv_evaluating = document.getElementById(id_dv_evaluating);
	if(dv_evaluating != null){
		return;
	}
	
	if(gvar.biblang.prog_bar == null){ gvar.biblang.prog_bar = {}; }
	gvar.biblang.prog_bar.start_time = performance.now();
	
	const tag_ev_tit = `${gvar.all_msg.evaluating} <span id=${id_evaluating_name}"></span><br>`;
	const tag_img = `<progress id="${id_evaluating_bar}" class="download_bar" value="0" max="1"></progress>`;
	
	const dv_verses = document.getElementById(id_verses);
	dv_evaluating = document.createElement("div");
	dv_evaluating.id = id_dv_evaluating;
	dv_evaluating.innerHTML = tag_ev_tit + tag_img;
	
	dv_verses.prepend(dv_evaluating);
	
}

function end_biblang_command(){
	let dv_evaluating = document.getElementById(id_dv_evaluating);
	if(dv_evaluating != null){
		dv_evaluating.remove();
	}
}

function set_orig_txt(bibobj){
	const txt_id = bibobj.id_dv_ver + SUF_VERSE_TXT;
	const dv_txt = document.getElementById(txt_id);
	dv_txt.innerHTML = dv_txt.orig_txt;
}

function has_local_scod_bible(bibobj){
	if(local_scod_bibles[bibobj.bible] == 1){
		return true;
	}
	return false;
}

function turn_on_scod(bibobj, tok){
	if(! has_local_scod_bible(bibobj)){
		return;
	}
	const txt_id = bibobj.id_dv_ver + SUF_VERSE_TXT;
	const dv_txt = document.getElementById(txt_id);
	const vs_txt = dv_txt.orig_txt;
	const rxo = new RegExp(tok.sco, "g");
	const vs_ocu = get_txt_matches(vs_txt, rxo);
	const htm = insert_all_tags(vs_txt, vs_ocu, "is_sel_scod", bibobj);
	dv_txt.innerHTML = htm.txt;
}

export function fill_strong_parts(bibobj){
	if(bibobj.dict != "SBIB"){
		bibobj.sparts = null;
		return;
	}
	if(! has_local_scod_bible(bibobj)){
		return;
	}
	const vtxt = bibobj.vtxt;
	if(vtxt == null){
		console.error("vtxt == null");
		return;
	}
	bibobj.sparts = get_verse_parts(vtxt);
}

const regex_scode = /\[([HGhg])(\d+)\]/g;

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

function get_vid_citacion(vid){
	const vvs = vid.split(":");
	const book = Number(vvs[0]);
	const chapter = Number(vvs[1]);
	const verse = Number(vvs[2]);
	const cit = gvar.num2abbr[book] + "." + chapter + ":" + verse;
	return cit;
}

async function toggle_refs_menu(dv_itm, bibobj){
	const dv_expr = document.getElementById(id_expression);
	const vid = bibobj.id_dv_ver.split("_").join(":");
	if(DEBUG_VERSE_REFS){ console.log("toggle_refs_menu " + vid); }
	
	let ops = [gvar.all_msg.no_refs];	
	const refs = await get_verse_refs(vid);
	if(refs != null){
		const vrefs = refs.split(" ").sort(cmp_verses);
		ops = vrefs.map((vid) => get_vid_citacion(vid));
	}
	
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		let the_expr = val_sel;
		if((the_expr != null) && (the_expr != gvar.all_msg.no_refs)){
			dv_expr.value = the_expr;
			await do_select();
		}
		
		if(dv_ops.when_remove_fn != null){ dv_ops.when_remove_fn(); }
		dv_ops.remove();
		scroll_to_top(dv_expr);
	}
	const cls_men = ["aux_item"];
	const cls_itm = ["is_option"];
	const dv_to_scroll = null;
	const toggle_op = null;
	const dv_togg = toggle_select_option(dv_itm, id_verse_refs, ops, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	return dv_togg;
}

function get_example_htm(itm){
	let htm = `<span class="is_example_expr">${itm.expr}</span>`;
	if(itm.comment != null){
		htm += ` <span class="is_example_title">${itm.comment}</span>`;
	}
	return htm;
}

function toggle_lang_examples(examples){
	let toggle_op = "force";
	const dv_expr = document.getElementById(id_expression);
	let exam_vals = examples.map((itm) => get_example_htm(itm));
	let clk_fn = async function(dv_ret, dv_ops, val_sel, idx_sel){
		dv_expr.value = examples[idx_sel].expr;
		const conf = examples[idx_sel].conf;
		await do_select(conf);
	}
	const cls_men = ["aux_item", "has_border"];
	const cls_itm = [];
	const dv_select = document.getElementById(id_select);
	const dv_to_scroll = null;
	const dv_ope = toggle_select_option(dv_select, id_examples, exam_vals, clk_fn, cls_men, cls_itm, dv_to_scroll, toggle_op);
	toggle_button(id_examples, id_butt_examples);
}

function upper_first(cad){
	if(cad.length === 0){
		return cad;
	}
	return cad.charAt(0).toUpperCase() + cad.substring(1);
}

async function calc_vtxt_next_presentation(bibobj, bl_obj){
	const txt_id = bibobj.id_dv_ver + SUF_VERSE_TXT;
	const pre_id = bibobj.id_dv_ver + SUF_VERSE_PRE;
	
	let dv_txt = null;
	let dv_pre = null;
	let nxt_pre = "";
	
	if(! bl_obj.fill_only_data){
		dv_txt = document.getElementById(txt_id);
		dv_pre = document.getElementById(pre_id);
		nxt_pre = dv_pre.innerHTML;
	}
	
	const pLOC = gvar.biblang.curr_LOC;
	
	const is_stg_bib = gvar.is_strong_bib[pLOC];
	let pLOCx = "";
	if(is_stg_bib){
		pLOCx = pLOC.substring(0, pLOC.length - 1) + 'x';
	}

	let curr_cls = "";
	let nxt_cls = "";
	let conv_fn = null;
	let orig_pre = bibobj.bible;
	let is_LOC = false;
	let is_LOCx = false;
	let is_wstg = false;
	
	if(orig_pre != pLOC){
		orig_pre = upper_first(bibobj.bible.toLowerCase());
		if(bibobj.pre_conv_fn != null){
			const conv_fn = bibobj.pre_conv_fn;
			if(conv_fn == verse_to_hebrew){
				orig_pre = bibobj.bible.toUpperCase();
			}
			if(conv_fn == verse_to_min_greek){
				orig_pre = bibobj.bible.toLowerCase();
			}
			if(conv_fn == verse_to_may_greek){
				orig_pre = bibobj.bible.toUpperCase();
			}			
		}
	}

	if(nxt_pre == ""){
		nxt_pre = orig_pre;
	}
	const is_orig_pre = (nxt_pre == orig_pre);
	
	if(bibobj.dbg_calc_nxt_pre){
		console.log(`calc_vtxt_next_presentation. BEFORE. is_LOC=${is_LOC}. nxt_pre=${nxt_pre}. pLOC=${pLOC}. is_stg_bib=${is_stg_bib}.
			orig_pre=${orig_pre}. is_orig_pre=(${nxt_pre} == ${orig_pre})=${is_orig_pre}`);
	}
	
	if(bibobj.book > 39){
		const pNT = gvar.biblang.curr_NT.toUpperCase();
		const pnt = gvar.biblang.curr_NT.toLowerCase();
		const pNt = upper_first(pnt);
		const is_nt = (nxt_pre == pnt);
		const is_NT = (nxt_pre == pNT);
		const is_Nt = (nxt_pre == pNt);
		is_LOC = (nxt_pre == pLOC);
		is_LOCx = (nxt_pre == pLOCx);
		nxt_cls = "is_match_nt";
		if(is_nt){ // is pnt
			conv_fn = verse_to_min_greek;
			nxt_pre = pNT;
		}
		if(is_NT){ // is pNT
			conv_fn = verse_to_may_greek;
			nxt_pre = pNt;
		}
		if(is_Nt){ // is pNt
			nxt_pre = pLOC;
			nxt_cls = "is_match_loc";
		}
		if(is_LOC){ // is pLOC
			//was_loc = true;
			nxt_pre = pnt;
			if(is_stg_bib){ nxt_pre = pLOCx; }
		}
		if(is_LOCx){ // is pLOCx
			nxt_pre = pnt;
		}
	} else {
		const is_LXX = (gvar.biblang.curr_OT == "LXX");
		const pot = gvar.biblang.curr_OT.toLowerCase();  // only if is_LXX
		const pOT = gvar.biblang.curr_OT.toUpperCase();
		const pOt = upper_first(pot);
		const is_ot = (nxt_pre == pot); // only if is_LXX
		const is_OT = (nxt_pre == pOT);
		const is_Ot = (nxt_pre == pOt);
		is_LOC = (nxt_pre == pLOC);
		is_LOCx = (nxt_pre == pLOCx);
		nxt_cls = "is_match_ot";
		if(is_ot){ // is pot
			conv_fn = verse_to_hebrew;
			if(is_LXX){	conv_fn = verse_to_min_greek; }
			nxt_pre = pOT;
		}
		if(is_OT){ // is pOT
			conv_fn = verse_to_hebrew;
			if(is_LXX){	conv_fn = verse_to_may_greek; }
			nxt_pre = pOt;
		}
		if(is_Ot){ // is pOt
			nxt_pre = pLOC;
			nxt_cls = "is_match_loc";
		}
		if(is_LOC){ // is pLOC
			//was_loc = true;
			nxt_pre = pOT;
			if(is_stg_bib){ nxt_pre = pLOCx; }
			else if(is_LXX){ nxt_pre = pot; }
		}
		if(is_LOCx){ // is pLOCx
			nxt_pre = pOT;
			if(is_LXX){ nxt_pre = pot; }
		}
	}
	
	if(bibobj.dbg_calc_nxt_pre){
		console.log(`calc_vtxt_next_presentation. AFTER: is_LOC=${is_LOC}. nxt_pre=${nxt_pre}. pLOC=${pLOC}. orig_pre=${orig_pre}. `);
	}
	
	let vtxt = "INVALID_BIBLE_TEXT";
	const has_vstxt = (bibobj.vstxt != null);
	if(bibobj.vtxt != null){
		let is_orig = true;
		vtxt = bibobj.vtxt;
		if(is_stg_bib && has_vstxt){ vtxt = bibobj.vstxt; }
		if(! is_LOC && ! is_LOCx){
			await fill_cri_asc(bibobj);
			vtxt = bibobj.cri_asc;
			is_orig = false;
		} else {
			await fill_loc_asc(bibobj);
			vtxt = bibobj.loc_asc;
			if(is_stg_bib && ! is_LOCx && has_vstxt){ vtxt = bibobj.vstxt; }
		}
		if(conv_fn != null){
			vtxt = conv_fn(vtxt);
		}
		if(is_stg_bib && bibobj.dbg_calc_nxt_pre){
			console.log(`calc_vtxt_next_presentation. \n\t bibobj.vstxt=${bibobj.vstxt} \n\t  vtxt=${vtxt} `);
		}
		const is_not_loc = ((orig_pre != pLOC) && (! is_LOC) && (! is_LOCx));
		//if(is_orig_pre || is_not_loc){
		if(is_orig_pre || is_LOCx || is_not_loc){
			if(bibobj.dbg_calc_nxt_pre){
				console.log(`calc_vtxt_next_presentation. doing set_css_matches in vtxt=${vtxt}`);
			}
			add_scods_matches(bibobj, bl_obj);
			vtxt = set_css_matches(vtxt, bibobj, bl_obj);
		}
	}
	bibobj.curr_htm = vtxt;

	if(bl_obj.fill_only_data){
		return;
	}
	
	if(conv_fn == verse_to_hebrew){
		dv_txt.classList.add("in_right");
	} else {
		dv_txt.classList.remove("in_right");
	}
	dv_txt.innerHTML = vtxt;
	dv_txt.orig_txt = vtxt;
	
	is_LOC = is_LOC || is_LOCx;	
	
	if(is_LOC){
		dv_pre.classList.remove("is_match_loc");
		dv_pre.classList.add(nxt_cls);
	} 
	if((nxt_pre == pLOC) || (nxt_pre == pLOCx)){
		dv_pre.classList.remove("is_match_ot");
		dv_pre.classList.remove("is_match_nt");
		dv_pre.classList.add("is_match_loc");
	}
	if(is_LOC){
		dv_txt.classList.remove("is_match_ot");
		dv_txt.classList.remove("is_match_nt");
		dv_txt.classList.add("is_match_loc");
	} else {
		dv_txt.classList.remove("is_match_loc");
		if(bibobj.book > 39){
			dv_txt.classList.add("is_match_nt");
		} else {
			dv_txt.classList.add("is_match_ot");
		}
	}
	dv_pre.innerHTML = nxt_pre;
	
}

function get_matches_txta_rx(itm_txt){
	const trx = gvar.biblang.txta_rx;
	if(trx == null){
		return null;
	}
	if(trx.length < 2){
		return null;
	}
	const rx_str = trx.substring(1);
	const rxo = new RegExp(rx_str, "g");
	const vs_ocu = get_txt_matches(itm_txt, rxo);
	return vs_ocu;
}

function add_scods_matches(bibobj, bl_obj){
	const vstxt = bibobj.vstxt;
	if(vstxt == null){
		return;
	}
	
	const pLOC = gvar.biblang.curr_LOC;
	const is_stg_bib = gvar.is_strong_bib[pLOC];
	if(! is_stg_bib){
		return;
	}

	if(bl_obj.scod_found == null){ bl_obj.scod_found = {}; }

	const vs_id = bibobj.ocus_vs_id;
	if(bl_obj.scod_found[vs_id]){
		return;
	}
	
	if(gvar.biblang.all_ocu == null){ gvar.biblang.all_ocu = {}; }
	const comm_ocu = gvar.biblang.all_ocu;
	
	const all_scods = bl_obj.all_scods;
	let ii = 0;
	for(ii = 0; ii < all_scods.length; ii++){
		const scod = all_scods[ii];
		add_scod_ocus(scod, bibobj, bl_obj);
	}	

	bl_obj.scod_found[vs_id] = true;
}

function add_scod_ocus(scod, bibobj, bl_obj){
	if(bibobj.bible == null){ return; }
	const vstxt = bibobj.vstxt;
	if(vstxt == null){ return; }
	
	const vs_id = bibobj.ocus_vs_id;
	
	const tg_scod_str = `<${scod}${CLOSING_STRONG_CHAR}>`;
	const rxstr = `<(G|H)[0-9]*${CLOSING_STRONG_CHAR}>`;
	const rxo = new RegExp(rxstr, "g");
	let prv_beg = 0;
	const all_mocu = [];
	get_txt_matches(vstxt, rxo, (ocu, all_ocu) => {
		ocu.is_stg = true; 
		let prv_end = 0;
		let prv_ocu = null;
		if(all_ocu.length > 0){
			const lst = all_ocu.length - 1;
			prv_ocu = all_ocu[lst];
		}
		if(prv_ocu != null){
			prv_end = prv_ocu.idx + prv_ocu.lng;
		}
		const sub_vstxt = vstxt.substring(prv_end, ocu.idx);
		const is_empty = sub_vstxt.match(/^\s*$/);
		if(! is_empty){
			prv_beg = prv_end;
			ocu.beg = prv_beg;
		} else {
			if(prv_ocu != null){
				ocu.beg = prv_ocu.beg;
			} else {
				ocu.beg = prv_beg;
			}
		}
		ocu.tlng = (ocu.idx + ocu.lng) - ocu.beg;
		const tok = vstxt.substring(ocu.beg, (ocu.idx + ocu.lng));
		const scod_str = vstxt.substring(ocu.idx, ocu.idx + ocu.lng);
		//console.log(`scod_str=${scod_str}`);
		if(tg_scod_str == scod_str){
			all_mocu.push(ocu);
		}
		if(DEBUG_ADD_SCOD_OCUS){
			console.log(`tok='${tok}'`);
		}
	});
	
	if(all_mocu.length == 0){
		return;
	}
	fix_all_mocus(all_mocu);
	
	let bib = null;
	if(bl_obj.all_ocu == null){	bl_obj.all_ocu = {}; }
	const comm_ocu = bl_obj.all_ocu;
	if(comm_ocu[bibobj.bible] != null){ 
		bib = bibobj.bible;
	}
	const bibi = bibobj.bible + "i";
	if((bib == null) && (comm_ocu[bibi] != null)){
		bib = bibi;
	}
	if(bib == null){
		bib = bibobj.bible;
	}
	if(comm_ocu[bib] == null){ comm_ocu[bib] = {}; }
	
	if(comm_ocu[bib][vs_id] == null){ comm_ocu[bib][vs_id] = []; }
	comm_ocu[bib][vs_id].push(...all_mocu);	
}

function fix_all_mocus(all_mocu){
	let ii = 0;
	for(ii = 0; ii < all_mocu.length; ii++){
		const ocu = all_mocu[ii];
		ocu.idx = ocu.beg;
		ocu.lng = ocu.tlng;
	}
}

function remove_add_comment(){
	const dv_add = document.getElementById(id_add_comment);
	if(dv_add != null){
		dv_add.remove();
	}
}

function save_comment(inp_box, pnt_idx_sel){
	if(inp_box.value != ""){
		gvar.biblang.history[pnt_idx_sel].comment = inp_box.value;
		toggle_history_info("keep");
	} else {
		delete gvar.biblang.history[pnt_idx_sel].comment;
		toggle_history_info("keep");
	}
}

function toggle_add_comment(pnt_idx_sel){
	const dv_his_opers = document.getElementById(id_his_opers);
	let dv_add = get_new_dv_under(dv_his_opers, id_add_comment);
	if(dv_add == null){
		return null;
	}
	dv_add.classList.add("grid_add_his_comment");
	dv_add.innerHTML = "";
	
	dv_his_opers.when_remove_fn = remove_add_comment;
	
	const inp_box = document.createElement("input");
	inp_box.id = id_his_comment;
	inp_box.value = "";
	const comm = gvar.biblang.history[pnt_idx_sel].comment;
	if(comm != null){
		inp_box.value = comm;
	}
	inp_box.type = "text";
	dv_add.appendChild(inp_box);
	inp_box.focus();
	
	inp_box.addEventListener('keydown', async function(ev) {
		if(ev.key === "Enter"){
			ev.stopPropagation();
			save_comment(inp_box, pnt_idx_sel);
		}
	});

	const dv_save = document.createElement("div");
	dv_save.innerHTML = gvar.all_msg.save_button;
	dv_save.classList.add("is_button");
	dv_add.appendChild(dv_save);

	dv_save.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		save_comment(inp_box, pnt_idx_sel);
		/*
		if(inp_box.value != ""){
			gvar.biblang.history[pnt_idx_sel].comment = inp_box.value;
			toggle_history_info("keep");
		} else {
			delete gvar.biblang.history[pnt_idx_sel].comment;
			toggle_history_info("keep");
		}*/
		dv_his_opers.remove();
	});
	
	inp_box.scrollIntoView({ behavior: 'smooth'});
}

function init_shortcuts(){
	window.addEventListener('keydown', function(ev) {
		if(gvar.all_key_down == null){
			gvar.all_key_down = {};
		}
		const all_dwn = gvar.all_key_down;
		all_dwn[ev.key.toLowerCase()] = true;
		if((ev.ctrlKey || ev.metaKey) && all_dwn['a']){			
			ev.preventDefault();
			ev.stopPropagation();
			if(all_dwn['b']){
				toggle_books_info();
				scroll_to_top(document.getElementById(id_books));
			}
			if(all_dwn['c']){
				const dv_expr = document.getElementById(id_expression);
				dv_expr.value = "";
				dv_expr.focus();
				dv_expr.scrollIntoView({ behavior: 'smooth'});
			}
			if(all_dwn['d']){
				toggle_dbg_info();
				scroll_to_top(document.getElementById(id_dbg_data));
			}
			if(all_dwn['e']){
				toggle_lang_examples(gvar.examples);
				scroll_to_top(document.getElementById(id_examples));
			}
			if(all_dwn['f']){
				const dv_expr = document.getElementById(id_expression);
				dv_expr.focus();
				dv_expr.scrollIntoView({ behavior: 'smooth'});
			}
			if(all_dwn['h']){
				toggle_history_info();
				scroll_to_top(document.getElementById(id_history));
			}
			if(all_dwn['i']){
				init_history();
			}
			if(all_dwn['l']){
				const hrf = get_search_href();
				if((hrf != null) && (gvar.save_link_href == null)){ gvar.save_link_href = hrf; }
			}
			if(all_dwn['m']){
				toggle_pop_menu();
				//open_manual();
			}
			if(all_dwn['k']){
				toggle_show_link();
				scroll_to_top(document.getElementById(id_show_link));
			}
			if(all_dwn['s']){
				save_history();
			}
			if(all_dwn['u']){
				save_result();
			}
			if(all_dwn['v']){
				toggle_variables_info();
				scroll_to_top(document.getElementById(id_variables));
			}
		}
	});
	window.addEventListener('keyup', async function(ev) {
		if(gvar.all_key_down == null){
			gvar.all_key_down = {};
		}
		const kk = ev.key.toLowerCase();
		gvar.all_key_down[kk] = false;
	});
}

function save_result(){
	const obj = gvar.last_all_bibobj;
	if(obj != null){
		write_local_file(gvar.all_msg.results_fnam, obj);
	}
}

function save_history(){
	const obj = gvar.biblang.history;
	if(obj != null){
		write_local_file(gvar.all_msg.history_fnam, obj);
	}
}

function toggle_show_link(){
	const dv_select = document.getElementById(id_select);
	var dv_href = get_new_dv_under(dv_select, id_show_link, "force");
	if(dv_href == null){
		toggle_button(id_show_link, id_butt_show_link);
		return;
	}
	toggle_button(id_show_link, id_butt_show_link);
	dv_href.classList.add("search_info");

	dv_href.innerHTML = "";
	
	const hrf = get_search_href();
	
	const inp_box = document.createElement("input");
	inp_box.classList.add("full_width");
	inp_box.value = hrf;
	inp_box.type = "text";
	dv_href.appendChild(inp_box);
	
}

async function go_prev_chapter(){
	const dv_verses = document.getElementById(id_verses);
	const all_bibobj = dv_verses.all_bibobj;
	if(all_bibobj == null){
		console.error("all_bibobj == null");
		return;
	}
	if(all_bibobj.length == 0){
		console.error("all_bibobj.length == null");
		return;
	}
	const bibobj = all_bibobj[0];
	let boo = bibobj.book;
	let chp = bibobj.chapter - 1;
	if(chp < 1){
		if(boo > 1){
			boo--;
			const all_chp = Object.keys(bib_chapter_sizes[boo]);
			chp = all_chp[all_chp.length - 1];
		} else {
			chp = bibobj.chapter;
		}
	}
	let frm = gvar.num2abbr[boo] + "." + chp;
	
	const dv_expr = document.getElementById(id_expression);
	dv_expr.value = frm;
	await do_select();
}

async function go_next_chapter(){
	const dv_verses = document.getElementById(id_verses);
	const all_bibobj = dv_verses.all_bibobj;
	if(all_bibobj == null){
		console.error("all_bibobj == null");
		return;
	}
	if(all_bibobj.length == 0){
		console.error("all_bibobj.length == null");
		return;
	}
	const bibobj = all_bibobj[all_bibobj.length - 1];
	let boo = bibobj.book;
	let chp = bibobj.chapter + 1;
	const all_chp = Object.keys(bib_chapter_sizes[boo]);
	const num_chp = all_chp[all_chp.length - 1];
	if(chp > num_chp){
		if(boo < 66){
			boo++;
			chp = 1;
		} else {
			chp = bibobj.chapter;
		}
	}
	let frm = gvar.num2abbr[boo] + "." + chp;
	
	const dv_expr = document.getElementById(id_expression);
	dv_expr.value = frm;
	await do_select();
}

function go_verse(idx){
	const dv_verses = document.getElementById(id_verses);
	const all_bibobj = dv_verses.all_bibobj;
	if(all_bibobj == null){
		console.error("all_bibobj == null");
		return;
	}
	if(all_bibobj.length == 0){
		console.error("all_bibobj.length == null");
		return;
	}
	if((all_bibobj.length - 1) < idx){
		console.error("(all_bibobj.length - 1) < idx");
		return;
	}
	const bibobj = all_bibobj[idx];
	const dv_ver = document.getElementById(bibobj.id_dv_ver);
	scroll_to_top(dv_ver, dv_verses);
	scroll_to_top(dv_verses);
}

function toggle_show_message(msg){
	const dv_select = document.getElementById(id_select);
	const dv_href = get_new_dv_under(dv_select, id_show_message, "force");
	if(dv_href == null){
		return;
	}
	dv_href.classList.add("search_info");

	dv_href.innerHTML = msg;
	
	setTimeout(() => {
		dv_href.remove();
	}, 3000);

	dv_href.scrollIntoView({ behavior: 'smooth', block: 'center'});
	//scroll_to_top(dv_href);
}

async function go_prev_crono(){
	const dv_verses = document.getElementById(id_verses);
	const all_bibobj = dv_verses.all_bibobj;
	if(all_bibobj == null){
		console.error("all_bibobj == null");
		return;
	}
	if(all_bibobj.length == 0){
		console.error("all_bibobj.length == null");
		return;
	}
	const bibobj = all_bibobj[0];
	const vid = bibobj.id_dv_ver.split('_').join(':');
	const frm = `.dec_crono ; ${vid}`;
	
	const dv_expr = document.getElementById(id_expression);
	dv_expr.value = frm;
	await do_select();
}

async function go_next_crono(){
	const dv_verses = document.getElementById(id_verses);
	const all_bibobj = dv_verses.all_bibobj;
	if(all_bibobj == null){
		console.error("all_bibobj == null");
		return;
	}
	if(all_bibobj.length == 0){
		console.error("all_bibobj.length == null");
		return;
	}
	const bibobj = all_bibobj[all_bibobj.length - 1];
	const vid = bibobj.id_dv_ver.split('_').join(':');
	const frm = `.inc_crono ; ${vid}`;
	
	const dv_expr = document.getElementById(id_expression);
	dv_expr.value = frm;
	await do_select();
}

function calc_din_class(fmt_str, def_cls){
	if(gvar.biblang.all_styles == null){ gvar.biblang.all_styles = {}; }
	if(gvar.biblang.all_styles[fmt_str] != null){
		return gvar.biblang.all_styles[fmt_str];
	}
	const arr_fmt = fmt_str.split(':');
	if(fmt_str.startsWith('f:fcls')){
		if(DEBUG_FORMAT){ console.log(`trying old format = ${fmt_str}`); }
		if(arr_fmt.length > 1){
			const cls_nm1 = arr_fmt[1];
			if(DEBUG_FORMAT){ console.log(`returning old class= ${cls_nm1}`); }
			return cls_nm1;
		} 
		return def_cls;
	}
	if(DEBUG_FORMAT){ console.log(`calc_din_class CREATING NEW CLASS fmt_str= ${fmt_str}`); }
	if(gvar.biblang.curr_font_class_id == null){
		gvar.biblang.curr_font_class_id = 0;
	}
	gvar.biblang.curr_font_class_id++;
	
	const fcls_id = gvar.biblang.curr_font_class_id;
	
	const nm_cls = 'fcls' + fcls_id;
	if(DEBUG_FORMAT){ console.log(`calc_class_def clasname= ${nm_cls}`); }
	
	const fobj = calc_format_obj(arr_fmt);

	const cls_def = calc_class_def(nm_cls, fobj);
	if(DEBUG_FORMAT){ console.log(`DEFINING STYLE= ${cls_def}`); }
	
	const nw_style = document.createElement('style');
	nw_style.innerHTML = cls_def;	
	document.head.appendChild(nw_style);
	
	gvar.biblang.all_styles[fmt_str] = nm_cls;
	return nm_cls;
}

const format_keywords = {
	b: [ 'font-weight', 'bold'],
	bold: [ 'font-weight', 'bold'],
	i: [ 'font-style', 'italic'],
	italic: [ 'font-style', 'italic'],
	u: [ 'text-decoration', 'underline'],
	underline: [ 'text-decoration', 'underline'],
	black: [ 'color', 'black'],
	cw: [ 'color', 'white'],
	white: [ 'color', 'white'],
	cr: [ 'color', 'red'],
	red: [ 'color', 'red'],
	cb: [ 'color', 'blue'],
	blue: [ 'color', 'blue'],
	cy: [ 'color', 'yellow'],
	yellow: [ 'color', 'yellow'],
	cg: [ 'color', 'green'],
	green: [ 'color', 'green'],
	comic: [ 'font-family', 'bangers_font'],
	cgg: [ 'color', '#00f600'],
};

function is_number(val){
	if((typeof val === 'number') && ! isNaN(val)){
		return true;
	}
	return false;
}

function calc_format_obj(fmt_arr){	
	if(gvar.biblang.format_key_word == null){
		gvar.biblang.format_key_word = format_keywords;
	}
	const fmt_obj = {};
	let ii = 0;
	for(ii = 0; ii < fmt_arr.length; ii++){
		if(ii == 0){
			continue;
		}
		let itm = fmt_arr[ii];
		if(itm.length == 0){
			continue;
		}
		if(gvar.biblang.format_key_word[itm] != null){
			const att = gvar.biblang.format_key_word[itm];
			const nm = att[0];
			const val = att[1];
			fmt_obj[nm] = val;
			continue;
		}
		const fst = itm[0];
		if(is_number(Number(fst))){
			fmt_obj['font-size'] = itm;
			if(DEBUG_FORMAT){ console.log(`got font-size= ${itm}`); }
		} else if(fst == '#'){
			if((itm.length > 1) && (itm[1].match(/^\w/))){
				itm = itm.substring(1);
			}
			fmt_obj['color'] = itm;
			if(DEBUG_FORMAT){ console.log(`got color= ${itm}`); }
		} else {
			const fmly = itm.replaceAll('.', ' ');
			add_google_font(itm);
			fmt_obj['font-family'] = `'${fmly}'`;
		}
	}
	return fmt_obj;
}

function calc_class_def(nm_cls, fobj){
	if(DEBUG_FORMAT){ console.log(`calc_class_def clasname= ${nm_cls}`); }
	const df_beg = `.${nm_cls} {`;
	const keys = Object.keys(fobj);
	let df = df_beg;
	let ii = 0;
	for(ii = 0; ii < keys.length; ii++){
		const kk = keys[ii];
		df += "\n";
		df += `\t${kk}: ${fobj[kk]};`;
	}
	df += '\n}';
	return df;
}

function add_google_font(itm){
	
	const fnam = itm.replaceAll('.', '+');
	//const fmly = itm.replaceAll('.', '_');
	//const furl = `https://fonts.googleapis.com/css?family=${fnam}`;
	const furl = `https://fonts.googleapis.com/css2?family=${fnam}:wght@400;700&display=swap`;

	if(DEBUG_FORMAT){ console.log(`add_google_font url= ${furl}`); }
	
	const flnk = document.createElement('link');
	flnk.rel = 'stylesheet';
	flnk.href = furl;
	document.head.appendChild(flnk);

}

async function toggle_scod_full_def(dv_def, scod, lang){

	var dv_txt = get_new_dv_under(dv_def, id_full_scod_def);
	if(dv_txt == null){
		gvar.id_load_file_caller = id_select;
		return;
	}
	gvar.id_load_file_caller = id_full_scod_def;

	add_drag_handler(id_full_scod_def, go_prev_scod, go_next_scod, scod);

	dv_txt.classList.add("full_width");
	dv_txt.style.whiteSpace = 'pre-wrap';

	const odef = await get_scode_full_def(scod, lang);
	const dicdef = get_case_def_obj(odef);
	const hds = gvar.fields_stg_def;

	const full_txt = `
${hds.orig} ${odef.orig}

${dicdef.dic}
${dicdef.def}

${hds.orin} ${odef.orin}

${hds.sdef}
${odef.sdef}

${hds.posp} ${odef.posp}
${dicdef.ent} ${dicdef.idx}
${hds.tran} ${odef.tran}
	`;

	dv_txt.textContent = full_txt;
	return dv_txt;
}

function get_case_def_obj(obj_def){
	const hds = gvar.fields_stg_def;
	let vdic = "NO_DIC";
	let vdef = "NO_DEF";
	let vent = "NO_ENT";
	let vidx = "NO_IDX";
	if(obj_def.bdbd != null){
		vdic = hds.bdbd;
		vdef = obj_def.bdbd;
	}
	if(obj_def.thad != null){
		vdic = hds.thad;
		vdef = obj_def.thad;
	}
	if(obj_def.twot != null){
		vent = hds.twot;
		vidx = obj_def.twot;
	}
	if(obj_def.tdnt != null){
		vent = hds.tdnt;
		vidx = obj_def.tdnt;
	}
	return {dic:vdic, def:vdef, ent:vent, idx:vidx};
}

function fill_LOCx_scods(bibobj, bl_obj){
	if(! gvar.is_strong_bib[bibobj.bible]){ return {}; }

	const vs_ocu = get_bibobj_ocus(bibobj, bl_obj);
	if(vs_ocu == null){ return {}; }
	if(bibobj == null){ return {}; }
	if(bibobj.vtxt == null){ return {}; }
	const bk_num = bibobj.book;

	//const tg_scod_str = `<${scod}${CLOSING_STRONG_CHAR}>`;
	//const rxstr = `\\[\\((G|H)[0-9]*\\)${CLOSING_STRONG_CHAR}\\]`;
	const rxstr = `\\[(G|H)([0-9]*)${CLOSING_STRONG_CHAR}\\]`;
	const rxo = new RegExp(rxstr);

	const all_stg = {};
	let ii = 0;
	for(; ii < vs_ocu.length; ii++){
		const ocu = vs_ocu[ii];
		if(ocu.lng < 1){ continue; }
		if(ocu.is_stg){ continue; }

		const vtxt = bibobj.vtxt;
		const end_pos = ocu.idx + ocu.lng;

		let matches = null;
		const ocu_txt = vtxt.substring(ocu.idx, end_pos);
		matches = ocu_txt.match(rxo); // inside ocu
		if(matches){
			const the_scod = matches[1] + matches[2];
			all_stg[the_scod] = true;
			continue;
		}

		const rest_txt = vtxt.substring(end_pos);
		matches = rest_txt.match(rxo); // first outside ocu
		if(matches){
			const the_scod = matches[1] + matches[2];
			all_stg[the_scod] = true;
		}
	}

	bibobj.LOCX_scods = all_stg;
	if(DEBUG_TXTA_STGS){
		console.log(all_stg);
	}
	return all_stg;
}

function get_socus_options(scod, all_ocus, { lang = "es" } = {}){
	const entries = Object.entries(all_ocus).filter(
		([trans, valor]) => ((typeof valor === "object") && (valor !== null) && ("IN" in valor))
	);
	//pct_in
	const missing = (typeof all_ocus.M === "number") ? all_ocus.M : 0;
	const tot_in = entries.reduce((acc, [, val]) => (acc + (val.IN ?? 0)), 0);
	const tot_orig = tot_in + missing;

	const all_str_ocus = entries
		.sort(([str_A, ocus_A], [str_B, ocus_B]) => {
			const in_A = ocus_A.IN ?? 0;
			const in_B = ocus_B.IN ?? 0;
			if(in_B !== in_A){ return in_B - in_A; }
			return str_A.localeCompare(str_B, lang, { sensitivity: "base" });
		})
		.map(([trans, val]) => {
			const num_in = val.IN ?? 0;
			const num_out = val.OUT ?? 0;
			const pct_in =
				tot_orig > 0 ? ((num_in / tot_orig) * 100).toFixed(3) : "0.000";

			const simple = to_simple_text(trans);
			let no_in = "";
			if(num_out > 0){
				no_in = `     <span class="bad">${num_out} ${gvar.all_msg.icon_not_ok}</span>`;
			}
			return `'${simple}'  <span class="good">${num_in} ${gvar.all_msg.icon_ok} (${pct_in}%)</span>${no_in}`;
		});

	if(missing > 0){
		const pct_miss = (tot_orig > 0) ? ((missing / tot_orig) * 100).toFixed(3) : "0.000";
		const fst_lin = `<span class="bad">${missing} ${gvar.all_msg.icon_not_ok} (${pct_miss}%)</span> ${gvar.all_msg.not_in_trad_ocus}`;
		all_str_ocus.unshift(fst_lin);
	}

	all_str_ocus.unshift(`TOTAL ${tot_orig} ${gvar.all_msg.scod_total_ocus} <b>${scod}</b> ${gvar.all_msg.scod_in_orig}`);

	return all_str_ocus;
}

function to_simple_text(texto) {
  return texto
    .replace(/ñ/g, "\u0000")
    .replace(/Ñ/g, "\u0001")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0000/g, "ñ")
    .replace(/\u0001/g, "Ñ")
	//.replace(/\s+/g, ".+")
	;
}

function write_local_file(fnam, obj){
	const data = [];
	const the_str = JSON.stringify(obj, null, "  ");
	data.push(the_str);

	const file = new File(data, fnam, {type: 'application/octet-stream'});
	var url = URL.createObjectURL(file);
	window.open(url);
	URL.revokeObjectURL(url); // This seems to work here.
}

function read_buff(to_load, is_bin, pbar) {
	return new Promise((resolve, reject) => {
		const rdr = new FileReader();

		rdr.onprogress = (ev) => {
			if(ev.lengthComputable && (ev.total > 0) && (pbar != null)){
				pbar.value = (ev.loaded / ev.total);
			}
		};

		rdr.onload = () => {
			if(pbar != null){ pbar.value = 1; }
			resolve(rdr.result);
		};
		rdr.onerror = () => reject(rdr.error);
		rdr.onabort = () => reject(new Error("FileReader aborted"));

		if(is_bin){
			rdr.readAsArrayBuffer(to_load);
		} else {
			rdr.readAsText(to_load);
		}
	});
}

function get_sql_js(sqlDir = "../code/sql") {
	if(gvar.sql_js){ return gvar.sql_js; }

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
			locateFile: (file) => {
				console.log(`SQL loader loading ${file}`);
				return `${sqlDir}/${file}`;
			},
		})
	);

	return gvar.sql_js;
}

function get_local_bible_info(db){
	const binfo = {};
	if(DEBUG_LOAD_LOCAL_BIBLE){
		binfo.rows = [];
	}
	try {
		const stmt = db.prepare("SELECT * FROM info");

		while (stmt.step()) {
			const vr = stmt.getAsObject();

			if(DEBUG_LOAD_LOCAL_BIBLE){
				binfo.rows.push(vr);
				console.log("GOT MYBIBLE vr");
				console.log(vr);
			}

			if((typeof vr.name === 'string') && (vr.name.toLowerCase() == "description")){
				const desc = no_parentesis(vr.value);
				binfo.description = desc;
			}
			if((typeof vr.name === 'string') && (vr.name.toLowerCase() == "language")){
				binfo.language = vr.value;
			}
		}
		stmt.free();
		binfo.kind = MYBIBLE_KIND;
		return binfo;
	} catch (err){
		console.error(`NOT_A_MYBIBLE_MODULE. TRYING MYSWORD.`, err);
	};

	try {
		const stmt = db.prepare("SELECT * FROM Details");

		while (stmt.step()) {
			const vr = stmt.getAsObject();

			if(DEBUG_LOAD_LOCAL_BIBLE){
				binfo.rows.push(vr);
				console.log("GOT MYSWORD vr");
				console.log(vr);
			}

			if(typeof vr.Description === 'string'){
				const desc = no_parentesis(vr.Description);
				binfo.description = desc;
			}
			if(typeof vr.Language === 'string'){
				binfo.language = vr.Language;
			}
		}
		stmt.free();
		binfo.kind = MYSWORD_KIND;
		return binfo;
	} catch (err){
		console.error(err);
	};

	console.error(`IS NOT A VALID MODULE`);
	throw new Error("IS NOT A VALID MODULE");
	return binfo;
}

function add_mysword_verse(bib, vr){
	const book = gvar.num2book_en[vr.Book];
	const wd_keys = [book, vr.Chapter];
	const txt = wd_keys.reduce((acc, kk) => (acc[kk] ??= {}), bib);
	txt[vr.Verse] = vr.Scripture;
}

function get_mysword_bible(db){
	let limit = "";
	if(DEBUG_LOAD_LOCAL_BIBLE){
		limit = " LIMIT 10";
	}
	const bib = {};
	try {
		const stmt = db.prepare(`SELECT * FROM Bible${limit}`);

		while (stmt.step()) {
			const vr = stmt.getAsObject();
			add_mysword_verse(bib, vr);
		}
		stmt.free();

		//console.dir(bib, { depth: null, colors: true });
	} catch(err){
		console.error(err);
	}
	return bib;
}

function add_mybible_verse(bib, vr){
	const book_num = gvar.mybibnum2num[vr.book_number];
	const book = gvar.num2book_en[book_num];
	const wd_keys = [book, vr.chapter];
	const txt = wd_keys.reduce((acc, kk) => (acc[kk] ??= {}), bib);
	txt[vr.verse] = vr.text;
}

function get_mybible_bible(db){
	let limit = "";
	if(DEBUG_LOAD_LOCAL_BIBLE){
		limit = " LIMIT 10";
	}
	const bib = {};
	try {
		const stmt = db.prepare(`SELECT * FROM verses${limit}`);

		while (stmt.step()) {
			const vr = stmt.getAsObject();
			add_mybible_verse(bib, vr);
		}
		stmt.free();

	} catch(err){
		console.error(err);
	}
	return bib;
}

function no_parentesis(fnam){
	const kk = fnam.replaceAll("(", "").replaceAll(")", "");
	return kk;
}

function loc_bib_selec_option(dv_menu, dv_ret, dv_ops, val_sel, idx_sel){
	if(val_sel == gvar.all_msg.bibles_choose){
		dv_ops.remove();
		toggle_choose_modu_bibles();
		return;
	}
	const cod = get_crit_cod(val_sel);
	if(cod != null){
		dv_menu.innerHTML = cod;
	}
	dv_ops.remove();
}

function loc_bib_get_options(base_ops){
	update_selected_mod_bibs();

	const all_sel = Object.values(gvar.selected_mod_bibs).map((binfo) => `(${binfo.bibid}) ${binfo.description}`);
	base_ops.push(...all_sel);
	base_ops.push(gvar.all_msg.bibles_choose);
}

function toggle_choose_modu_bibles(){
	const dv_menus = document.getElementById(id_menus);

	let dv_choo_bibs = get_new_dv_under(dv_menus, id_choose_modu_bibles);
	if(dv_choo_bibs == null){
		console.log(`dv_choo_bibs == null`);
		return null;
	}

	const dv_choo_act = document.createElement("div");
	const cls_men = ["is_block", "grid_menus_back", "grid_item_all_col"];
	//dv_choo_act.classList.add("aux_item", "has_border");
	dv_choo_act.classList.add(...cls_men);
	dv_choo_bibs.appendChild(dv_choo_act);

	let num_loaded = 0;
	if(gvar.modu_bibs != null){ num_loaded = Object.keys(gvar.modu_bibs).length; }

	const dv_filter = document.createElement("div");
	dv_filter.innerHTML = gvar.all_msg.icon_lupa;
	dv_filter.classList.add("local_bible_info", "big_font");
	dv_choo_act.appendChild(dv_filter);

	const inp_box = document.createElement("input");
	inp_box.id = id_rx_bibles;
	inp_box.classList.add("aux_item");
	inp_box.value = "";
	inp_box.type = "text";
	dv_choo_act.appendChild(inp_box);

	inp_box.addEventListener('input', async function(ev) {
		const cad = inp_box.value;
		if(DEBUG_FILTER_BIBS){ console.log("inp_box.addEventListener" + cad); }
		filter_bibs_to_show(cad);
	});

	const dv_load = document.createElement("div");
	dv_load.innerHTML = gvar.all_msg.icon_folder;
	dv_load.classList.add("is_option", "big_font");
	dv_choo_act.appendChild(dv_load);

	bind_reader_local_sql_bible(dv_load);

	const dv_sele_mod = document.createElement("div");
	dv_sele_mod.innerHTML = gvar.all_msg.icon_finger_down;
	dv_sele_mod.classList.add("is_option", "big_font");
	dv_choo_act.appendChild(dv_sele_mod);

	const dv_dele_mod = document.createElement("div");
	dv_dele_mod.innerHTML = gvar.all_msg.icon_trash;
	dv_dele_mod.classList.add("is_option", "big_font");
	dv_choo_act.appendChild(dv_dele_mod);

	const dv_edit_mod = document.createElement("div");
	dv_edit_mod.innerHTML = gvar.all_msg.icon_pencil;
	dv_edit_mod.classList.add("is_option", "big_font");
	dv_choo_act.appendChild(dv_edit_mod);

	const dv_save_mod = document.createElement("div");
	dv_save_mod.innerHTML = gvar.all_msg.icon_save;
	dv_save_mod.classList.add("is_option", "big_font");
	dv_choo_act.appendChild(dv_save_mod);

	const dv_ok = document.createElement("div");
	dv_ok.innerHTML = gvar.all_msg.bibles_ok;
	dv_ok.classList.add("is_option");
	dv_choo_act.appendChild(dv_ok);

	const dv_all_loaded = document.createElement("div");
	dv_all_loaded.id = id_bibles_all_loaded;
	dv_all_loaded.innerHTML = gvar.all_msg.bibles_not_any;
	dv_all_loaded.classList.add("aux_item", "has_border");
	dv_choo_bibs.appendChild(dv_all_loaded);

	const all_mod_dvs = { filter: dv_filter, inp_box: inp_box, sele: dv_sele_mod, dele: dv_dele_mod,
		edit: dv_edit_mod, save: dv_save_mod, ok: dv_ok, };
	dv_all_loaded.all_mod_dvs = all_mod_dvs;

	dv_all_loaded.choo_mode = id_bible_sele_mode;
	update_choose_mode();

	update_all_loaded_modu_bibs_div();

	dv_sele_mod.addEventListener('click', function() { dv_all_loaded.choo_mode = id_bible_sele_mode; update_choose_mode(); });
	dv_dele_mod.addEventListener('click', function() { dv_all_loaded.choo_mode = id_bible_dele_mode; update_choose_mode(); });
	dv_edit_mod.addEventListener('click', function() { dv_all_loaded.choo_mode = id_bible_edit_mode; update_choose_mode(); });
	dv_save_mod.addEventListener('click', function() { dv_all_loaded.choo_mode = id_bible_save_mode; update_choose_mode(); });

	dv_ok.addEventListener('click', async function() {
		if((gvar != null) && gvar.skip_click){ return; }
		if(dv_all_loaded.choo_mode == id_bible_dele_mode){
			await delete_bibles_to_del();
			return;
		}
		if(dv_all_loaded.choo_mode == id_bible_save_mode){
			await save_bibles_to_save();
			return;
		}
		if(dv_all_loaded.choo_mode == id_bible_edit_mode){
			dv_choo_bibs.remove();
			return;
		}
		await select_bibles_to_sele();
		dv_choo_bibs.remove();
		//await test_indexedDB();
	});

	dv_load.scrollIntoView({ behavior: 'smooth'});
}

async function select_bibles_to_sele(){
	if(gvar.modu_bibs == null){
		return;
	}
	const dv_all_loaded = document.getElementById(id_bibles_all_loaded);
	const gv_bibkks = Object.keys(gvar.modu_bibs);

	let ii = 0;
	for(ii = 0; ii < gv_bibkks.length; ii++){
		const bibkk = gv_bibkks[ii];
		const binfo = gvar.modu_bibs[bibkk];
		if(binfo.bchoo_mode == id_bible_sele_mode){
			binfo.is_selected = true;
		} else {
			delete binfo.is_selected;
		}
	}
	if(gvar.local_selected == null){ gvar.local_selected = {}; }
	await sync_modu_bibs();
}

function turn_off(dv_choo){
	dv_choo.classList.remove("choo_bible_mod_on");
	dv_choo.classList.add("choo_bible_mod_off");
}

function turn_on(dv_choo){
	dv_choo.classList.remove("choo_bible_mod_off");
	dv_choo.classList.add("choo_bible_mod_on");
}

function update_choose_mode(){
	const dv_all_loaded = document.getElementById(id_bibles_all_loaded);
	const all_mod_dvs = dv_all_loaded.all_mod_dvs;
	if((gvar != null) && gvar.skip_click){ return; }
	const mod = dv_all_loaded.choo_mode;
	turn_off(all_mod_dvs.sele);
	turn_off(all_mod_dvs.dele);
	turn_off(all_mod_dvs.edit);
	turn_off(all_mod_dvs.save);
	if(mod == id_bible_dele_mode){
		turn_on(all_mod_dvs.dele);
	} else if(mod == id_bible_edit_mode){
		turn_on(all_mod_dvs.edit);
	} else if(mod == id_bible_save_mode){
		turn_on(all_mod_dvs.save);
	} else {
		turn_on(all_mod_dvs.sele);
	}
	dv_all_loaded.choo_mode = mod;
	update_all_loaded_modu_bibs_div();
	update_choose_bibs_ok();
}

async function test_indexedDB(){
	const db_bibkks = await list_store_ids();
	console.log("db_bibkks=");
	console.log(db_bibkks);

	try {
		await write_db_obj("DAT_JOSE", { nom: "jose", ced:"79523732", sub: { nom: "pedro", mas:"otra", menos: 40, }, hijos: 0, });
		await write_db_obj("DAT_PEDRO", { nom: "juana", sub: { nom: "nieto", mas:"hija" }, abuelos: 2, });
	} catch(err) {
		console.error(`COUD NOT ADD OBJECT to ${DB_NAME}`, err);
	}
}

function update_selected_mod_bibs(){
	gvar.selected_mod_bibs = {};
	if(gvar.modu_bibs == null){
		return;
	}
	const arr_sel = Object.values(gvar.modu_bibs).filter((binfo) => binfo.is_selected);
	for(const binfo of arr_sel){ gvar.selected_mod_bibs[binfo.bibid] = binfo; }
}

async function sync_modu_bibs(){
	const db_bibkks = await list_store_ids();
	if(db_bibkks == null){
		return;
	}
	const set_db_bibkks = new Set(db_bibkks);
	if(gvar.modu_bibs == null){ gvar.modu_bibs = {}; console.log(`RESETING_2 gvar.modu_bibs`); }
	let num_del = 0;
	let num_add = 0;
	let ii = 0;
	const gv_bibkks = Object.keys(gvar.modu_bibs);
	for(ii = 0; ii < gv_bibkks.length; ii++){
		const bibkk = gv_bibkks[ii];
		if(! set_db_bibkks.has(bibkk)){
			delete gvar.modu_bibs[bibkk];
			num_del++;
		}
	}
	for(ii = 0; ii < db_bibkks.length; ii++){
		const bibkk = db_bibkks[ii];

		if(bibkk.startsWith("../data/")){
			continue;
		}

		const st_binfo = gvar.modu_bibs[bibkk];
		if(DEBUG_SYNC_LOCAL_BIBLE && (st_binfo != null)){ console.log(`sync_modu_bibs. bibkk=${bibkk}. OK`); }
		if(st_binfo == null){
			if(DEBUG_SYNC_LOCAL_BIBLE){ console.log(`sync_modu_bibs. READING bibkk=${bibkk}`); }
			num_add++;

			const locbib = await read_db_obj(bibkk);
			if(DEBUG_SYNC_LOCAL_BIBLE){
				console.log(`sync_modu_bibs. READ bibkk=${bibkk}`);
				console.log(locbib);
			}
			if((locbib.data != null) && (locbib.data.binfo != null)){
				gvar.modu_bibs[bibkk] = JSON.parse(JSON.stringify(locbib.data.binfo));
				if(DEBUG_SYNC_LOCAL_BIBLE){
					console.log(`sync_modu_bibs. UPDATED bibkk=${bibkk}`);
					console.log(gvar.modu_bibs[bibkk]);
				}
			}
		}
	}
	update_selected_mod_bibs();
	let warn_del = "";
	if(num_del > 0){ warn_del = gvar.all_msg.icon_not_ok; }
	let warn_add = "";
	if(num_add > 0){ warn_add = gvar.all_msg.icon_not_ok; }
	console.log(`sync_modu_bibs. num_del=${num_del} ${warn_del} num_add=${num_add} ${warn_add}`);
	if(DEBUG_SYNC_LOCAL_BIBLE){
		console.log(`sync_modu_bibs. SYNCED gvar.modu_bibs`);
		console.log(gvar.modu_bibs);
	}
}

function update_all_choose_bibs_divs(){
	const dv_all_loaded = document.getElementById(id_bibles_all_loaded);
	const all_mod_dvs = dv_all_loaded.all_mod_dvs;
	const gv_bibkks = Object.keys(gvar.modu_bibs);
	if(gv_bibkks.length == 0){
		dv_all_loaded.innerHTML = gvar.all_msg.bibles_not_any;
		all_mod_dvs.sele.classList.add("no_display");
		all_mod_dvs.dele.classList.add("no_display");
		all_mod_dvs.edit.classList.add("no_display");
		all_mod_dvs.save.classList.add("no_display");
		dv_all_loaded.choo_mode = id_bible_sele_mode;
		update_choose_bibs_ok();
	} else {
		all_mod_dvs.sele.classList.remove("no_display");
		all_mod_dvs.dele.classList.remove("no_display");
		all_mod_dvs.edit.classList.remove("no_display");
		all_mod_dvs.save.classList.remove("no_display");
	}
	if(gv_bibkks.length < 10){
		all_mod_dvs.filter.classList.add("no_display");
		all_mod_dvs.inp_box.classList.add("no_display");
	} else {
		all_mod_dvs.filter.classList.remove("no_display");
		all_mod_dvs.inp_box.classList.remove("no_display");
		all_mod_dvs.inp_box.focus();
	}
}

function update_choose_bibs_ok(){
	// CAREFUL NOT TO GENERATE LOOP. KEEP THIS FUNCTION WITHOUT CALLING OTHER UPDATES
	const dv_all_loaded = document.getElementById(id_bibles_all_loaded);
	const nw_mod = dv_all_loaded.choo_mode;
	const dv_ok = dv_all_loaded.all_mod_dvs.ok;
	if(nw_mod == id_bible_dele_mode){
		dv_ok.innerHTML = gvar.all_msg.bibles_end_dele;
	} else if(nw_mod == id_bible_edit_mode){
		dv_ok.innerHTML = gvar.all_msg.bibles_end_edit;
	} else if(nw_mod == id_bible_save_mode){
		dv_ok.innerHTML = gvar.all_msg.bibles_end_save;
	} else {
		dv_ok.innerHTML = gvar.all_msg.bibles_end_sele;
	}
}

function update_all_loaded_modu_bibs_div(reset = true){
	if(gvar.modu_bibs == null){
		return;
	}
	const dv_all_loaded = document.getElementById(id_bibles_all_loaded);
	const gv_bibkks = Object.keys(gvar.modu_bibs);

	dv_all_loaded.innerHTML = "";

	let ii = 0;
	for(ii = 0; ii < gv_bibkks.length; ii++){
		const bibkk = gv_bibkks[ii];
		const binfo = gvar.modu_bibs[bibkk];
		if(reset){
			binfo.bchoo_mode = null;
			delete binfo.hide;
		}

		if(! binfo.hide){
			add_loaded_modu_bibs_div(dv_all_loaded, bibkk);
		}
		if(DEBUG_FILTER_BIBS && binfo.hide){ console.log(`HIDING ${binfo.bibid} ${binfo.description}`); }
	}

	update_all_choose_bibs_divs();
}

function add_loaded_modu_bibs_div(dv_all_loaded, bibkk){
	if(dv_all_loaded == null){ throw new Error(`add_loaded_modu_bibs_div. dv_all_loaded == null.`); }
	const binfo = gvar.modu_bibs[bibkk];
	if(binfo == null){ throw new Error(`add_loaded_modu_bibs_div. binfo == null`); }

	const num_kk = Object.keys(gvar.modu_bibs).length;
	if(num_kk == 1){
		dv_all_loaded.innerHTML = "";
	}

	if(binfo.bibid == null){
		binfo.bibid = choose_bibid();
		console.log("NEW bibid=" + gvar.modu_bibs[bibkk].bibid);
	}

	const bib_item_str = get_bib_item_str(binfo);

	const dv_bib = document.createElement("div");
	dv_bib.bibkk = bibkk;
	dv_bib.classList.add("bible_item");
	dv_bib.innerHTML = bib_item_str;
	const is_sele = ((dv_all_loaded.choo_mode == id_bible_sele_mode) && binfo.is_selected);
	if(is_sele || (binfo.bchoo_mode == dv_all_loaded.choo_mode)){
		if(is_sele){ binfo.bchoo_mode = id_bible_sele_mode; }
		const nw_cls = get_choo_cls(binfo.bchoo_mode);
		dv_bib.classList.add(nw_cls);
	} else {
		dv_bib.classList.add("local_bible_loaded");
	}
	dv_all_loaded.appendChild(dv_bib);

	dv_bib.addEventListener('click', function() {
		toggle_bib_sel(dv_all_loaded, dv_bib);
	});
}

function get_bib_item_str(binfo){
	const str_inf = `(${binfo.bibid}) ${binfo.description} ${binfo.bibkk}`;
	return str_inf;
}

function get_choo_cls(choo_id){
	let cls = "local_bible_loaded";
	if(choo_id == id_bible_dele_mode){
		cls = "local_bible_to_dele";
	} else if(choo_id == id_bible_edit_mode){
	} else if(choo_id == id_bible_save_mode){
		cls = "local_bible_to_save";
	} else if(choo_id == id_bible_sele_mode){
		cls = "local_bible_to_sele";
	}
	return cls;
}

function toggle_bib_sel(dv_all_loaded, dv_bib){
	const nw_mod = dv_all_loaded.choo_mode;
	if(nw_mod == id_bible_edit_mode){
		toggle_bible_edit(dv_bib);
		return;
	}

	const bibkk = dv_bib.bibkk;
	const binfo = gvar.modu_bibs[bibkk];

	const prv_cho_id = binfo.bchoo_mode;
	if(prv_cho_id == null){
		binfo.bchoo_mode = nw_mod;
	} else {
		binfo.bchoo_mode = null;
	}

	const prv_cls = get_choo_cls(prv_cho_id);
	dv_bib.classList.remove(prv_cls);
	const nw_cls = get_choo_cls(binfo.bchoo_mode);
	dv_bib.classList.add(nw_cls);
}

async function delete_bibles_to_del(){
	for(const bibkk of Object.keys(gvar.modu_bibs)){
		const binfo = gvar.modu_bibs[bibkk];
		if(binfo.bchoo_mode == id_bible_dele_mode){
			await delete_db_obj(bibkk);
			delete gvar?.full_bible?.[binfo.bibid];
			delete gvar?.selected_mod_bibs?.[binfo.bibid];
			delete gvar?.modu_bibs?.[bibkk];
		}
	}
	await sync_modu_bibs();
	update_all_loaded_modu_bibs_div();
}

function toggle_bible_edit(dv_bib){
	const bibkk = dv_bib.bibkk;
	const binfo = gvar.modu_bibs[bibkk];

	const dv_edi_bib = get_new_dv_under(dv_bib, id_bible_edit_item);
	if(dv_edi_bib == null){
		return null;
	}
	dv_edi_bib.classList.add("grid_bible_edit_item");
	dv_edi_bib.innerHTML = "";

	const inp_id = document.createElement("input");
	inp_id.classList.add("inp_bib_id");
	inp_id.value = binfo.bibid;
	inp_id.type = "text";
	dv_edi_bib.appendChild(inp_id);

	const inp_nm = document.createElement("input"); //
	inp_nm.classList.add("inp_bib_name");
	inp_nm.value = binfo.description;
	inp_nm.type = "text";
	dv_edi_bib.appendChild(inp_nm);

	const dv_save = document.createElement("div");
	dv_save.innerHTML = gvar.all_msg.bibles_ok;
	dv_save.classList.add("is_button", "inp_bib_ok");
	dv_edi_bib.appendChild(dv_save);

	dv_save.addEventListener('click', function() {
		if((gvar != null) && gvar.skip_click){ return; }
		set_bible_info(dv_bib, inp_id.value, inp_nm.value);
		dv_edi_bib.remove();
	});

	inp_id.addEventListener('keydown', async function(ev) {
		if(ev.key === "Enter"){
			console.log(`inp_id GOT Enter`);
			ev.preventDefault();
			ev.stopPropagation();
			inp_nm.focus();
		}
		if(ev.key === "Tab"){
			console.log(`inp_id GOT Tab`);
			ev.preventDefault();
			ev.stopPropagation();
			inp_nm.focus();
		}
	});

	inp_nm.addEventListener('keydown', async function(ev) {
		if(ev.key === "Enter"){
			console.log(`inp_nm GOT Enter`);
			ev.preventDefault();
			ev.stopPropagation();
			dv_save.focus();
		}
		if(ev.key === "Tab"){
			console.log(`inp_nm GOT Tab`);
			ev.preventDefault();
			ev.stopPropagation();
			dv_save.focus();
		}
	});

	inp_id.focus();
	inp_id.scrollIntoView({ behavior: 'smooth'});
}

function set_bible_info(dv_bib, bibid, bibnm){
	const set_bibids = new Set(Object.values(gvar.modu_bibs).map((bb) => bb.bibid));

	const bibkk = dv_bib.bibkk;
	const binfo = gvar.modu_bibs[bibkk];
	if(! set_bibids.has(bibid) && (gvar.loc_bible_nams[bibid] == null)){
		if(gvar.full_bible?.[bibid] != null){
			delete gvar.full_bible[bibid];
		}
		if(gvar.selected_mod_bibs?.[bibid] != null){
			delete gvar.selected_mod_bibs[bibid];
		}
		binfo.bibid = bibid;
	}
	binfo.description = bibnm;

	dv_bib.innerHTML = get_bib_item_str(binfo);
}

function choose_bibid(){
	const pref = "B";
	let ii = 0;
	try{
		const all_bibids = Object.values(gvar.modu_bibs).map((bb) => bb.bibid);
		const set_bibids = new Set(all_bibids);

		ii = all_bibids.length;
		while(set_bibids.has(pref + ii)){
			ii++;
		}
	} catch(err){
		console.error(err);
	}
	return pref + ii;
}

function save_file(nam, obj) {
	const the_str = JSON.stringify(obj, null, "  ");
	const blob = new Blob([the_str], { type: "application/json" });
	const url = URL.createObjectURL(blob);

	const a = document.createElement("a");
	a.href = url;
	a.download = nam;
	a.style.display = "none";
	document.body.appendChild(a);
	a.click();
	a.remove();

	setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function save_bibles_to_save(){
	for(const bibkk of Object.keys(gvar.modu_bibs)){
		const binfo = gvar.modu_bibs[bibkk];
		if(binfo.bchoo_mode == id_bible_save_mode){
			const obj_save = {};
			obj_save.binfo = binfo;
			const locbib = await read_db_obj(binfo.bibkk);
			if((locbib.data != null) && (locbib.data.verses != null)){
				obj_save.verses = locbib.data.verses;
				const fnam = binfo.bibkk + ".json";
				toggle_show_message(`SAVING ${fnam}`);
				save_file(fnam, obj_save);
			}
		}
	}
	update_all_loaded_modu_bibs_div();
}

function filter_bibs_to_show(cad){
	const all_str = cad.split(/\s/).map((cc) => cc.toLowerCase());;
	const gv_bibkks = Object.keys(gvar.modu_bibs);

	let ii = 0;
	for(ii = 0; ii < gv_bibkks.length; ii++){
		const bibkk = gv_bibkks[ii];
		const binfo = gvar.modu_bibs[bibkk];
		const bib_item_str = get_bib_item_str(binfo);
		const txt = bib_item_str.toLowerCase();
		const mm = all_str.every((ss) => txt.includes(ss));
		if(! mm){
			binfo.hide = true;
		} else {
			delete binfo.hide;
		}
	}
	if(DEBUG_FILTER_BIBS){ console.log("filter_bibs_to_show. cad=" + cad); }
	update_all_loaded_modu_bibs_div(false);
}

function bind_local_file_reader_to_dv(
	trigger_div,
	is_bin,
	is_mul,
	onload_fn,
	final_fn = null
) {
	if(gvar.read_file_counter == null){ gvar.read_file_counter = 0; }

	trigger_div.addEventListener("click", (ev) => {
		if (ev.target?.tagName === "INPUT") return;
		if (globalThis.gvar?.skip_click) return;

		const id = `inp_local_file_${trigger_div.dataset.fileInpId || (++(gvar.read_file_counter))}`;
		trigger_div.dataset.fileInpId = id.replace("inp_local_file_", "");

		// Si ya hay uno abierto para ESTE disparador, ignora el clic
		if (document.getElementById(id)) return;

		const inp_box = document.createElement("input");
		inp_box.id = id;
		inp_box.type = "file";
		inp_box.multiple = Boolean(is_mul);
		inp_box.accept = is_bin
			? ".mybible,.sqlite,.sqlite3,.db,application/x-sqlite3"
			: ".json,.txt,application/json";
		inp_box.style.display = "none";
		trigger_div.appendChild(inp_box);

		const cleanup = () => inp_box.remove();

		inp_box.addEventListener("cancel", cleanup, { once: true });

		inp_box.addEventListener("change", async () => {
			try {
				const files = inp_box.files ? Array.from(inp_box.files) : [];
				if (files.length === 0) return;

				for (const to_load of files) {
					const fnam = to_load.name;
					try {
						const fdata = await read_buff(to_load, is_bin);
						await onload_fn?.(fnam, fdata);
					} catch (err) {
						const prefix = globalThis.gvar?.all_msg?.read_local_file_failed ?? "Error reading";
						toggle_show_message(`${prefix} ${fnam}. ${err?.message ?? err}`);
						console.error(`CANNOT READ_local_file=${fnam}`, err);
					}
				}
				await final_fn?.();
			} finally {
				cleanup();
			}
		}, { once: true });

		inp_box.click();
	});
}

function bind_reader_local_sql_bible(dv_load){
	bind_local_file_reader_to_dv(dv_load, true, true, async (fnam, fdata) => {
		const bibkk = no_parentesis(fnam);
		if(DEBUG_LOAD_LOCAL_BIBLE){ console.log(`GOT data of file ${bibkk}`); }

		const dv_all_loaded = document.getElementById(id_bibles_all_loaded);

		if(gvar.modu_bibs == null){ gvar.modu_bibs = {}; console.log(`RESETING_1 gvar.modu_bibs`); }
		gvar.modu_bibs[bibkk] = {};

		const SQL = await get_sql_js();
		const db = new SQL.Database(new Uint8Array(fdata));

		try {
			const binfo = get_local_bible_info(db);
			binfo.bibkk = bibkk;
			gvar.modu_bibs[bibkk] = binfo; // nedded in add_loaded_modu_bibs_div

			let bib = null;
			if(binfo.kind == MYSWORD_KIND){
				bib = get_mysword_bible(db);
				if(DEBUG_LOAD_LOCAL_BIBLE){ console.log(`LOADED MYSWORD BIBLE ${bibkk}`); }
			}
			if(binfo.kind == MYBIBLE_KIND){
				bib = get_mybible_bible(db);
				if(DEBUG_LOAD_LOCAL_BIBLE){ console.log(`LOADED MYBIBLE BIBLE ${bibkk}`); }
			}

			if(bib != null){
				const locbib = {};
				locbib.binfo = binfo;
				locbib.verses = bib;
				await write_db_obj(bibkk, locbib);
			}

			if(dv_all_loaded != null){
				add_loaded_modu_bibs_div(dv_all_loaded, bibkk);
			}

			if(DEBUG_LOAD_LOCAL_BIBLE){
				console.log("GOT_MODULE_INFO");
				console.log(binfo);
			}
			//console.log(bib);
		} finally {
			db.close();
		}
	},
	update_all_choose_bibs_divs
	);
}

function bind_reader_history_file(dv_op_his){
	bind_local_file_reader_to_dv(dv_op_his, false, false, (fnam, fdat) => {
		const his = JSON.parse(fdat);
		//console.log(his);
		gvar.biblang.history = his;
		const dv_hist = document.getElementById(id_history);
		if(dv_hist != null){
			toggle_history_info("keep");
		}
		console.log("RECUPERAR " + fnam + " TERMINADO");
	});
}

async function unregister_all_service_workers({ filter, clearCaches = false } = {}) {
	const result = {
		total: 0,
		unregistered: 0,
		failed: [],
		cachesCleared: false,
	};

	if (!('serviceWorker' in navigator)) {
		return result;
	}

	const registrations = await navigator.serviceWorker.getRegistrations();
	const targets = typeof filter === 'function'
		? registrations.filter(filter)
		: registrations;

	result.total = targets.length;

	await Promise.all(
		targets.map(async (reg) => {
			try {
				const ok = await reg.unregister();
				if (ok) {
					result.unregistered += 1;
				} else {
					result.failed.push({ scope: reg.scope, error: new Error('unregister() returned false') });
				}
			} catch (error) {
				result.failed.push({ scope: reg.scope, error });
			}
		})
	);

	if (clearCaches && 'caches' in globalThis) {
		const keys = await caches.keys();
		await Promise.all(keys.map((key) => caches.delete(key)));
		result.cachesCleared = true;
	}

	return result;
}

function to_rel_pth(url) {
	const scope = gvar.sw_scope;
	if(scope == null){ throw new Error(`scope == null`); }
	const scopePath = new URL(scope).pathname.replace(/\/?$/, '/');
	const pth = url.pathname.startsWith(scopePath)
		? url.pathname.slice(scopePath.length)
		: url.pathname.replace(/^\//, '');
	return pth;
}

async function update_cache(algo = 'SHA-512') {
	if (! ("caches" in window)) {
		console.error(`! ("caches" in window)`);
		return;
	}
	if(gvar.sw_hashes == null){ gvar.sw_hashes = {}; }

	const cache = await caches.open(CACHE_NAME);
	const requests = await cache.keys();
	const now_ms = Date.now();
	const now_dt = new Date().toISOString();

	console.log(`update_cache. UPDATING ${requests.length} CACHE entries in SW CACHE (${CACHE_NAME}).`);
	let num_ok = 0;
	for (const request of requests) {
		const response = await cache.match(request);
		if(! response){
			console.error(`! response`);
			continue;
		}

		const nxt_hash = {};

		const iso_cached = response.headers.get("sw_cached_at");
		const t_cached = Date.parse(iso_cached);
		const bad_cached = Number.isNaN(t_cached);

		const url = new URL(request.url);
		const pth = to_rel_pth(url);

		if(DEBUG_SW_UPDATE){ console.log(`CACHE SW. UPDATING ${pth}`); }

		if(bad_cached){
			if(gvar.sw_hashes[pth] != null){ delete gvar.sw_hashes[pth]; }
			await cache.delete(request);
			console.log(`CACHE SW. DELETING ${pth}. Case bad cache date`);
			continue;
		}

		if(all_cached[pth] == null){
			if(gvar.sw_hashes[pth] != null){ delete gvar.sw_hashes[pth]; }
			await cache.delete(request);
			console.log(`CACHE SW. DELETING ${pth}. Case (all_cached[pth] == null)`);
			continue;
		}

		let calc_h = false;
		const prv_hash = gvar.sw_hashes[pth];
		if(prv_hash == null){ calc_h = true; }
		else {

			const t_hashed = Date.parse(prv_hash.date);
			const bad_hashed = Number.isNaN(t_hashed);
			if(bad_hashed || (t_hashed < t_cached)) { calc_h = true; }

			if(bad_hashed || (t_hashed > now_ms)) { calc_h = true; }

			if(prv_hash.hash == null){ calc_h = true; }
		}

		let c_hash = null;
		if(calc_h){
			const buffer = await response.arrayBuffer();
			c_hash = await calc_hash(buffer, algo);
		} else {
			c_hash = prv_hash.hash;
		}

		const manif_hash = all_cached[pth];
		if(c_hash != manif_hash){
			if(gvar.sw_hashes[pth] != null){ delete gvar.sw_hashes[pth]; }
			await cache.delete(request);
			console.log(`CACHE SW. DELETING ${pth}. Case hash_in_cache=\n${c_hash} != hash_in_manifest=\n${manif_hash}`);
			continue;
		}

		nxt_hash.date = now_dt;
		nxt_hash.hash = c_hash;
		gvar.sw_hashes[pth] = nxt_hash;
		if(DEBUG_SW_UPDATE){ console.log(`CACHE SW. UPDATED HASH for ${pth} OK.`); }
		num_ok++;
	}
	console.log(`update_cache. UPDATED OK ${num_ok} CACHE entries in SW CACHE (${CACHE_NAME}).`);
}

async function calc_hash(data, algo = 'SHA-512') {
	if (!globalThis.crypto?.subtle) {
		console.error("calc_hash needs HTTPS or localhost context (Web Crypto subtle).");
		return;
	}

	const digest = await crypto.subtle.digest(algo, data);
	const bytes = new Uint8Array(digest);

	// Conversión directa a hex de 128 caracteres
	const str_hash = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
	return str_hash;
}
