#!/bin/bash
# Собирает в игру все готовые окрасы всех зверей: кадры -> pet/actor/<зверь>-<окрас>/, портрет -> pet/pets/<зверь>-<окрас>.webp, список -> pet/actor/list.js
#   P=/путь/к/python bash pack-all.sh [папка с c/ d/ g/, по умолчанию /home/claude/anim] [--force]
# Чего ещё нет или что не дорисовано, пропускает; уже собранное и не изменившееся не трогает (если не --force). Размер окраса: MB=9; только один: ONLY=cat-black
set -e
cd "$(dirname "$0")/../.."; P=${P:-python3}; SRC=${1:-/home/claude/anim}; FORCE=$2; [ "$SRC" = --force ] && { SRC=/home/claude/anim; FORCE=--force; }; MB=${MB:-9}; MBG=${MBG:-13.5} # жираф выше, кадры крупнее
export NUMBA_NUM_THREADS=1 OMP_NUM_THREADS=1
NEED="idle idle2 look happy hello sad wash bat stand sit go gor walk2 walk2r stop stopr turn turnr eatin eat eatout pounce lie sleep wake"
pack() { # зверь, окрас, папка кадров, программа для dx/hit/ball
  local d=$3/clips/$2 o=pet/actor/$1-$4 c n; [ -z "$ONLY" ] || [ "$ONLY" = "$1-$4" ] || return 0; [ -f "$d/meta.json" ] || { echo "— $1-$4: нет"; return 0; }
  for c in $NEED; do n=$("$P" -c "import json,sys;m=json.load(open('$d/meta.json'));print(m['$c']['n']-1 if '$c' in m else -1)"); [ "$n" -ge 0 ] && [ -f "$d/$c/$(printf %02d "$n").png" ] || { echo "— $1-$4: не дорисован ($c)"; return 0; }; done
  if [ -z "$FORCE" ] && [ -f "$o/index.json" ] && [ -z "$(find "$d" -newer "$o/index.json" \( -name '*.png' -o -name meta.json \) -print -quit)" ]; then echo "= $1-$4: уже собран"; return 0; fi
  grep -q '"dx"' "$d/meta.json" || { [ -f "$3/meta_move.py" ] && (cd "$3" && "$P" meta_move.py "$2" >/dev/null); }
  grep -q '"head"' "$d/meta.json" || { [ -f "$3/meta_head.py" ] && (cd "$3" && "$P" meta_head.py "$2" >/dev/null); }
  echo "+ $1-$4"; "$P" pet-app/scripts/pack-clips.py "$d" "$o" --max-mb "$([ "$1" = giraffe ] && echo "$MBG" || echo "$MB")"; "$P" pet-app/scripts/stills.py pet/pets "$1-$4=$d/idle/00.png"
}
for c in ginger grey black snow; do pack cat $c "$SRC/c" $c; done
for c in golden black chocolate; do pack dog $c "$SRC/d" $c; done
for c in classic dark; do pack giraffe $c "$SRC/g" $c; done
{ echo '// какие звери уже с полной анимацией (пишет pet-app/scripts/pack-all.sh)'; printf 'window.ACTORS = ['; ls -d pet/actor/*/index.json | sed "s#pet/actor/\(.*\)/index.json#'\1'#" | paste -sd, | tr -d '\n'; echo '];'; } > pet/actor/list.js
cat pet/actor/list.js; du -ch pet/actor/*/ | tail -12
