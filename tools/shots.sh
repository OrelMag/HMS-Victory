#!/bin/sh
# Several screenshots side by side: tools/shots.sh name "query" [name "query" ...]
n=0; while [ $# -gt 1 ]; do node tools/shot.mjs "$1" "$2" 2>&1 | grep -v "X4122\|Clock\|PCFSoft" & shift 2; n=$((n+1)); [ $((n%4)) -eq 0 ] && wait; done; wait
