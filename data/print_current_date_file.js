

import * as filesys from "node:fs";

async function main_print_curr_date(){
	if (process.argv.length < 3) {
		console.log('Usage: node ' + process.argv[1] + ' <file_name>');
		process.exit(1);
	}

	let file_nm = process.argv[2];

	const dt = new Date().toISOString();;

	const file_str = `

export const DATA_UPDATE_ISO_DATE = "${dt}";

`;

	filesys.writeFileSync(file_nm, file_str);
	console.log("WROTE FILE=" + file_nm);
}

main_print_curr_date();

//remove_puntuation();
