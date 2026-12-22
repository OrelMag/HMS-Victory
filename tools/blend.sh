#!/bin/sh
# Rebuild Blender libraries side by side and pack them for the page.  usage: tools/blend.sh [--preview] lib [lib...]
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
P=; [ "$1" = --preview ] && { P=1; shift; }
node --no-warnings tools/dump-config.mjs || exit 1
mkdir -p screenshots/tmp; rc=0; pids=
for l in "$@"; do (
  "$B" -b --python-exit-code 1 --python blender/build.py -- $l > screenshots/tmp/$l.log 2>&1; e=$?
  grep -E "EXPORT|BUILT|Error|error|File \"|assert" screenshots/tmp/$l.log | grep -v "Saved as"
  [ $e -ne 0 ] && { tail -5 screenshots/tmp/$l.log; exit 1; }
  [ -n "$P" ] && "$B" -b blender/$l.blend --python blender/preview.py -- "$(pwd -W 2>/dev/null || pwd)/screenshots/tmp/sheet_$l.png" > screenshots/tmp/$l.pre.log 2>&1
  exit 0 ) & pids="$pids $!"; done
for p in $pids; do wait $p || rc=1; done
exit $rc
