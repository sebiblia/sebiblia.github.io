async function import_file_sw(bib_fl, fl_id) {
	if(gvar.sw_listeners == null){ gvar.sw_listeners = new Map(); } // url -> performance.now()
	const abs_url = new URL(bib_fl, window.location.href).href;

	const tm = performance.now();
	if(gvar.sw_listeners.size == 0){ gvar.sw_min_listener_tm = tm; }
	gvar.sw_listeners.set(abs_url, tm);

	start_pbar(bib_fl, fl_id);

	try {
		add_dbg_log('importing file ' + bib_fl);
		const resp = await import(bib_fl);
		add_dbg_log('FINISHED importing file ' + bib_fl);
		return resp;
	} finally {
		gvar.sw_listeners.delete(abs_url);
		gvar.sw_min_listener_tm = Math.min(...gvar.sw_listeners.values());
		delete gvar.sw_min_owner;
		end_pbar();
	}
}

function start_pbar(file_nam, fl_id){
	if(in_nodejs()){	// working from node
		return;
	}

	let dv_loading = document.getElementById(id_dv_loading);
	if(dv_loading != null){
		return;
	}

	const dv_verses = document.getElementById(id_verses);
	let dv_ver_to_ana = null;
	if(gvar.curr_dv_ver_id != null){
		dv_ver_to_ana = document.getElementById(gvar.curr_dv_ver_id);
	}

	const msg_ld = gvar.all_msg.loading;
	const tag_fl_nam = `<div class="file_loading_name"><a class="exam_ref" href=${file_nam}>${msg_ld} ${fl_id}</a></div><br>`;
	const tag_img = `<progress id="${id_ui_loading}" class="download_bar" value="0" max="1"></progress>`;

	dv_loading = document.createElement("div");
	dv_loading.id = id_dv_loading;
	dv_loading.innerHTML = tag_fl_nam + tag_img;

	let dv_to_scroll = dv_verses;
	if(dv_ver_to_ana != null){
		dv_ver_to_ana.insertAdjacentElement('afterend', dv_loading);
		dv_to_scroll = dv_ver_to_ana;
	} else {
		dv_verses.prepend(dv_loading);
	}
}

function end_pbar(){
	if(in_nodejs()){	// working from node
		return;
	}
	let dv_loading = document.getElementById(id_dv_loading);
	if(dv_loading != null){
		dv_loading.remove();
	}
}

