#!/bin/bash
# lib/preview.sh <episode>: contact sheets (8 pictures each) + report.txt in build/preview, to look at before rendering
set -o pipefail; rm -rf build/preview; mkdir -p build/preview
{ node lib/voice.mjs "$1" | tail -20 && node lib/timeline.mjs "$1" && node lib/validate.mjs "$1"; } 2>&1 | tee build/preview/report.txt; ok=$?
if [ $ok = 0 ]; then
  T=$(node -p "const T=JSON.parse(require('fs').readFileSync('build/timeline.json'));[...Array(32).keys()].map(i=>(.05+i*(T.dur-.1)/31).toFixed(2)).join()")
  node lib/render.mjs --stills "$T" --scale .5 --blur 1 2>&1 | grep -v 404 | tee -a build/preview/report.txt; ok=$?
  node lib/mix.mjs 2>&1 | tee -a build/preview/report.txt; m=$?; [ $m = 0 ] || ok=$m
  echo "sheet times, left to right, top to bottom, 8 per sheet: $T" >> build/preview/report.txt
  ffmpeg -v error -y -framerate 1 -i build/st/%03d.jpg -vf "scale=400:-1,tile=4x2" build/preview/sheet%d.jpg || ok=1
  grep -q '^PAGE' build/preview/report.txt && ok=1
fi
[ $ok = 0 ] && echo "PREVIEW OK" >> build/preview/report.txt || echo "PREVIEW FAILED" >> build/preview/report.txt
tail -1 build/preview/report.txt; exit $ok
