#!/usr/bin/env bash
# Langkah akhir FFmpeg: naikkan aras + limiter, loudnorm linear 2 laluan (-14 LUFS), AAC, faststart
# Guna: tools/finish.sh VISUAL.mp4 AUDIO.wav KELUAR.mp4
set -euo pipefail
VIS=$1; WAV=$2; OUT=$3; TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
ukur(){ ffmpeg -hide_banner -nostats -i "$1" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p' > "$2"; }
g(){ python3 -c "import json,sys;print(json.load(open(sys.argv[1]))[sys.argv[2]])" "$1" "$2"; }
ukur "$WAV" "$TMP/1.json"
GAIN=$(python3 -c "print(round(-14-($(g "$TMP/1.json" input_i)),2))")
# Limiter pada 192 kHz supaya puncak sebenar (true peak) terkawal; loudnorm kekal linear, jadi ducking tidak berubah
ffmpeg -v error -y -i "$WAV" -af "aresample=192000,volume=${GAIN}dB,alimiter=limit=0.785:attack=4:release=60:level=false,aresample=48000" -c:a pcm_s24le "$TMP/lim.wav"
ukur "$TMP/lim.wav" "$TMP/2.json"
J="$TMP/2.json"
ffmpeg -hide_banner -nostats -y -i "$VIS" -i "$TMP/lim.wav" -map 0:v -map 1:a -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g "$J" input_i):measured_TP=$(g "$J" input_tp):measured_LRA=$(g "$J" input_lra):measured_thresh=$(g "$J" input_thresh):offset=$(g "$J" target_offset):linear=true:print_format=summary,aresample=48000" \
  -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest \
  -metadata title="TVPSS SK Sri Gunung Pulai - Kembali ke Sekolah 2027" "$OUT" 2>&1 | grep -E 'Normalization|Output (Integrated|True)|rror'
