#!/bin/bash
# 8 súbežných priechodov (každá trieda 2x), súhrn
O="${1:-/tmp}"; cd "$(dirname "$0")/.."; rm -f "$O"/m_*.txt
for c in war ran mag nec; do for i in 1 2; do timeout 100 node tools/bot.mjs $c 14 > "$O/m_$c$i.txt" 2>&1 & done; done; wait
for f in "$O"/m_*.txt; do basename $f .txt; grep -h "UVIAZOL\|ZLYHALO\|Error" $f | cut -c1-400; tail -1 $f; grep -o "min=[0-9.]*\|boss=[0-9]*\|deaths=[0-9]*" $f | paste - - - | awk -F'\t' '{gsub(/[a-z]+=/,"");printf "%s/%s/†%s ",$1,$2,$3}'; echo; done
