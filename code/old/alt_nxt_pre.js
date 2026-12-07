const nxt_pre_ot_heb = {
	LOC: { conv_fn: null, cls: ["is_match_loc", ], nxt: "LOCx", },
	LOCx: { conv_fn: null, cls: ["is_match_loc", ], nxt: "OT", },
	OT: { conv_fn: verse_to_hebrew, cls: ["in_right", "is_match_ot", ], nxt: "OTa", },
	OTa: { conv_fn: null, cls: ["is_match_ot", ], nxt: "LOC", },
};

const nxt_pre_ot_gre = {
	LOC: { conv_fn: null, cls: ["is_match_loc", ], nxt: "LOCx", },
	LOCx: { conv_fn: null, cls: ["is_match_loc", ], nxt: "ot", },
	ot: { conv_fn: verse_to_min_greek, cls: ["is_match_ot", ], nxt: "OT", },
	OT: { conv_fn: verse_to_may_greek, cls: ["is_match_ot", ], nxt: "OTa", },
	OTa: { conv_fn: null, cls: ["is_match_ot", ], nxt: "LOC", },
};

const nxt_pre_nt = {
	LOC: { conv_fn: null, cls: ["is_match_loc", ], nxt: "LOCx", },
	LOCx: { conv_fn: null, cls: ["is_match_loc", ], nxt: "nt", },
	nt: { conv_fn: verse_to_min_greek, cls: ["is_match_nt", ], nxt: "NT", },
	NT: { conv_fn: verse_to_may_greek, cls: ["is_match_nt", ], nxt: "NTa", },
	NTa: { conv_fn: null, cls: ["is_match_nt", ], nxt: "LOC", },
};

async function get_next_presentation(bibobj, bl_obj){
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
		if(is_orig_pre || is_not_loc){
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

