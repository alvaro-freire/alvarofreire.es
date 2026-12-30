#!/usr/bin/env bash
# From source to the files the site serves. See README.md for what it needs.
#   film/render.sh              everything
#   film/render.sh wide-es …    these cuts, reusing plates and audio: wide, tall, wide-es, tall-es
set -euo pipefail
cd "$(dirname "$0")"
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1
HF="${HYPERFRAMES:-npx hyperframes@0.10.82}"
out=../public/film; mkdir -p renders "$out"

if [ $# = 0 ]; then
  node art/render.mjs
  python audio/voice.py && python audio/score.py
  for lang in en es; do python audio/mix.py $lang; cp "audio/captions.$lang.vtt" "$out/"; done
  set -- wide tall wide-es tall-es
fi

cut() { # name, composition, web width:height
  local lang=en; [[ $1 = *-es ]] && lang=es
  $HF render . $2 -q looks -o "renders/$1.mp4"
  # Audio straight from the mix, not from the render's own AAC
  local in=(-i "renders/$1.mp4" -i "assets/mix.$lang.wav" -map 0:v -map 1:a -t 30)
  ffmpeg -v error -y "${in[@]}" -vf "scale=$3:flags=lanczos" -c:v libx264 -preset veryslow -crf 25 -profile:v high -pix_fmt yuv420p -tune animation -x264-params keyint=60:aq-mode=3:aq-strength=1.2 -movflags +faststart -c:a aac -aac_tns 0 -b:a 160k -ar 48000 "$out/$1.mp4"
  ffmpeg -v error -y "${in[@]}" -vf "scale=$3:flags=lanczos" -c:v libsvtav1 -preset 4 -crf 42 -g 60 -pix_fmt yuv420p10le -svtav1-params film-grain=0:tune=0 -c:a libopus -b:a 112k "$out/$1.webm"
  [ $lang = es ] || ffmpeg -v error -y -ss 8.9 -i "renders/$1.mp4" -frames:v 1 -vf "scale=$3:flags=lanczos" -c:v libwebp -quality 78 "$out/$1.webp"
  # The mix peaks at -1.2 dBTP: an encoder that adds a click (ffmpeg's AAC did, with TNS) goes over
  for f in "$out/$1.mp4" "$out/$1.webm"; do
    peak=$(ffmpeg -hide_banner -i "$f" -vn -af ebur128=peak=true -f null - 2>&1 | awk '/Peak:/ { p = $2 } END { print p }')
    awk -v p="$peak" 'BEGIN { exit !(p < -0.3) }' || { echo "$f peaks at $peak dBTP" >&2; exit 1; }
  done
  ls -la "$out/$1".*
}
for name; do
  comp="-c compositions/$name.html"; [ "$name" = wide ] && comp=""
  [[ $name = wide* ]] && cut "$name" "$comp" 1600:900 || cut "$name" "$comp" 864:1080
done
