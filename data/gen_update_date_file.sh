
#!/bin/bash

CURR_DIR=$(pwd)
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

node print_current_date_file.js LAST_UPDATE.js

cd $CURR_DIR
