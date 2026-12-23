#!/usr/bin/env bash
# 使い方: ./make.sh 出力.mp4（必要: node, playwright, python3, ffmpeg）
set -euo pipefail; cd "$(dirname "$0")"; [ -d node_modules ] || npm i --silent
python3 build.py && node render.cjs all && ffmpeg -v error -y -framerate 30 -i frames/%04d.jpg -f lavfi -i anullsrc=r=48000:cl=stereo -shortest -vf "scale=in_range=pc:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p" -c:v libx264 -preset medium -crf 15 -profile:v high -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 96k -movflags +faststart "$1"
