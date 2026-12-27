#!/usr/bin/env bash
# Пробы озвучки рекламы Next Salah: открытые голоса Piper (ru, en) и espeak-ng (uz, для сравнения).
# Для каждого голоса — его карточка с лицензией (MODEL_CARD) и mp3 с тремя подписями и названием.
set -euo pipefail
OUT="$PWD/out"; mkdir -p "$OUT/cards" "$OUT/samples" /tmp/v
BASE=https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0
curl -fsSL "$BASE/voices.json" -o "$OUT/voices.json"
python3 - "$OUT/voices.json" > /tmp/v/list.txt <<'PY'
import json,sys
v=json.load(open(sys.argv[1]))
want=['ru_RU','en_US','en_GB','uz_UZ','kk_KZ']
for k,x in sorted(v.items()):
    if x['language']['code'] in want and x['quality'] in ('medium','high'):
        files=[f for f in x['files'] if f.endswith('.onnx')]
        print(k, files[0])
PY
cat /tmp/v/list.txt
lines() { python3 -c "import json,sys;print('\n'.join(json.load(open('lines.json'))[sys.argv[1]]))" "$1"; }
while read -r key onnx; do
  lang=${key%%_*}; [ "$lang" = ru ] || [ "$lang" = en ] || [ "$lang" = uz ] || continue
  dir=$(dirname "$onnx")
  curl -fsSL "$BASE/$dir/MODEL_CARD" -o "$OUT/cards/$key.txt" || echo "нет карточки" > "$OUT/cards/$key.txt"
  curl -fsSL "$BASE/$onnx" -o /tmp/v/m.onnx && curl -fsSL "$BASE/$onnx.json" -o /tmp/v/m.onnx.json
  i=0; parts=()
  while IFS= read -r line; do i=$((i+1)); echo "$line" | piper --model /tmp/v/m.onnx --output_file /tmp/v/$i.wav >/dev/null 2>&1; parts+=(/tmp/v/$i.wav); done < <(lines "$lang")
  sox "${parts[0]}" -n stat >/dev/null 2>&1 || true
  ffmpeg -y -loglevel error -i "${parts[0]}" -i "${parts[1]}" -i "${parts[2]}" -i "${parts[3]}" -filter_complex "[0][1][2][3]concat=n=4:v=0:a=1,apad=pad_dur=0.2,loudnorm" -c:a libmp3lame -q:a 3 "$OUT/samples/$key.mp3" || true
  rm -f /tmp/v/*.wav
done < /tmp/v/list.txt
# узбекский: открытого голоса Piper нет — espeak-ng (механический, GPL, звук можно использовать свободно)
i=0; parts=()
while IFS= read -r line; do i=$((i+1)); espeak-ng -v uz -s 150 -w /tmp/v/u$i.wav "$line" || true; parts+=(/tmp/v/u$i.wav); done < <(lines uz)
ffmpeg -y -loglevel error -i "${parts[0]}" -i "${parts[1]}" -i "${parts[2]}" -i "${parts[3]}" -filter_complex "[0][1][2][3]concat=n=4:v=0:a=1,loudnorm" -c:a libmp3lame -q:a 3 "$OUT/samples/uz-espeak.mp3" || true
ls -la "$OUT/samples"
