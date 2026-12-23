#!/usr/bin/env bash
# 使い方: ./make.sh        … 動画を書き出す
#         ./make.sh still 0 11.5 … 指定秒の静止画だけ書き出す
# 必要: node, playwright, ffmpeg, python3 (numpy, pillow)
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p assets raw; npm i --silent
U=https://kensetsu-jin.com/wp-content/uploads/2026/06
for f in genba1.webp genba4.webp kumagai-9.webp cropped-aichatch.jpg; do [ -s raw/$f ] || curl -fsS "$U/$f" -o raw/$f; done
[ -s raw/profile.webp ] || curl -fsS "$U/%E3%83%97%E3%83%AD%E3%83%95%E3%82%A3%E3%83%BC%E3%83%AB.webp" -o raw/profile.webp
c(){ ffmpeg -v error -y -i "raw/$1" -vf "$2" -q:v 2 "assets/$3"; }
c genba4.webp "crop=1593:2832:1500:0,scale=1296:-2" rebar.jpg
c genba1.webp "crop=3398:2832:470:0,scale=1620:-2" worker.jpg
c kumagai-9.webp "crop=3398:2832:421:0,scale=1620:-2" person.jpg
c profile.webp "scale=1120:-2:flags=lanczos,unsharp=5:5:0.5" operator.jpg
cp raw/cropped-aichatch.jpg assets/logo.jpg
python3 concrete.py; node map.mjs >/dev/null; node build.mjs
if [ "${1:-}" = still ]; then node render.cjs "$@"; exit; fi
node render.cjs all
ffmpeg -v error -y -framerate 30 -i frames/%04d.jpg -f lavfi -i anullsrc=r=48000:cl=stereo -shortest \
 -vf "scale=in_range=pc:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p" \
 -c:v libx264 -crf 16 -maxrate 16M -bufsize 24M -profile:v high -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
 -c:a aac -b:a 128k -movflags +faststart ../hokkaido-kensetsujin_30s.mp4
