#!/usr/bin/env bash
# 人生アーカイブを archive/<YYYY>/ に置く・読む。決まりは governance/life-archive.md。
#
#   tools/lifelog/archive.sh publish <work-dir> <YYYY|life>
#       <work-dir> の作業結果を archive/<YYYY>/ に置く（life は生まれてからの通史 archive/life/）。
#         <work-dir>/ledger/*        源ごとの ledger・coverage・questions、merged.jsonl、resolve.json
#         <work-dir>/review/**       全体版の成果物（private を含む）       → sealed/review/ に暗号化して置く
#         <work-dir>/README.md       その年の源の一覧と入口                    → archive/<YYYY>/README.md
#         <work-dir>/review-public/** 公開版の成果物（public のレコードだけ）→ review/ に平文で置く（public-check 必須）
#       ledger は全部 sealed/ledger/ に暗号化し、merged.jsonl から public だけを ledger/public.jsonl に平文で置く。
#       旅・移動の出来事・予定のうち今日の前後 14 日（HOLD_TRAVEL=YYYY-MM-DD..YYYY-MM-DD で変えられる）にかかるものは平文に出さない。
#       review-public/ も同じ日付で filter したレコードから作ること。
#       中身が変わっていない暗号文は作り直さない（sealed/SHA256SUMS で比べる）。
#   tools/lifelog/archive.sh open <YYYY> <out-dir> [paths...]
#       sealed/ のうち paths（sealed/ からの相対。glob 可。省略で全部）を Actions で復号して <out-dir> に展開する。
#       コミット前のファイルを読むときは DISPATCH_REF=<ブランチ>。
#   tools/lifelog/archive.sh copy-to-drive <YYYY>
#       全体版の成果物を、本人が読むための写しとして Drive の life-ops/archive/<YYYY>/review/ に置く。
set -euo pipefail

DIR="$(cd "$(dirname "$0")/../.." && pwd)"
SB="node $DIR/tools/sealbox/sealbox.mjs"
LL="node $DIR/tools/lifelog/lifelog.mjs"
usage() { sed -n '2,18p' "$0"; exit 2; }

# <src> を <dst>.sealed に暗号化する。平文の sha256 が SHA256SUMS と同じなら作り直さない
seal_one() {
  local src=$1 rel=$2 sums=$3 dst=$4
  local sum; sum=$(sha256sum "$src" | cut -d' ' -f1)
  if [[ -f "$dst/$rel.sealed" ]] && grep -qxF "$sum  $rel" "$sums.old" 2>/dev/null; then :
  else
    mkdir -p "$(dirname "$dst/$rel")"
    $SB seal "$src" --pub "$DIR/tools/sealbox/public.key" > "$dst/$rel.sealed"
  fi
  echo "$sum  $rel" >> "$sums"
}

publish() {
  local work=${1:?} year=${2:?}
  [[ "$year" =~ ^([0-9]{4}|life)$ ]] || usage
  [[ -f "$work/ledger/merged.jsonl" ]] || { echo "error: $work/ledger/merged.jsonl がありません" >&2; exit 1; }
  local root="$DIR/archive/$year" sealed="$DIR/archive/$year/sealed"
  mkdir -p "$sealed"

  # 1. 形を検査する（源の ledger どうしと、統合後の 1 本を別々に。id は統合の前後で重ならない）
  local v; v=$(mktemp)
  local srcs=(); for f in "$work"/ledger/*.jsonl; do [[ "$f" == */merged.jsonl ]] || srcs+=("$f"); done
  for set in "${srcs[*]}" "$work/ledger/merged.jsonl"; do
    # shellcheck disable=SC2086
    $LL validate $set > "$v" || { tail -20 "$v" >&2; rm -f "$v"; exit 1; }
  done
  rm -f "$v"

  # 2. 公開版は public-check を通るものだけ
  if [[ -d "$work/review-public" ]]; then
    $LL public-check $(find "$work/review-public" -type f -name '*.md' | sort) | tail -1
  fi

  # 3. 暗号化して置く（ledger の全部と、全体版の成果物）。消えたファイルの暗号文も消す
  [[ -f "$sealed/SHA256SUMS" ]] && mv "$sealed/SHA256SUMS" "$sealed/SHA256SUMS.old"
  : > "$sealed/SHA256SUMS"
  local f rel
  while IFS= read -r f; do
    rel="ledger/${f#"$work/ledger/"}"
    [[ "$rel" == ledger/resolve.json ]] && continue
    seal_one "$f" "$rel" "$sealed/SHA256SUMS" "$sealed"
  done < <(find "$work/ledger" -type f | sort)
  if [[ -d "$work/review" ]]; then
    while IFS= read -r f; do
      seal_one "$f" "review/${f#"$work/review/"}" "$sealed/SHA256SUMS" "$sealed"
    done < <(find "$work/review" -type f | sort)
  fi
  rm -f "$sealed/SHA256SUMS.old"
  while IFS= read -r f; do
    rel="${f#"$sealed/"}"
    cut -c67- "$sealed/SHA256SUMS" | grep -qxF "${rel%.sealed}" || rm -f "$f"
  done < <(find "$sealed" -type f -name '*.sealed')
  find "$sealed" -type d -empty -delete

  # 4. 平文で置く（public の ledger・判定・公開版の成果物）
  mkdir -p "$root/ledger"
  local hold=${HOLD_TRAVEL:-$(date -u -d '14 days ago' +%F)..$(date -u -d '14 days' +%F)}
  $LL filter "$work/ledger/merged.jsonl" --max-sensitivity public --hold-travel "$hold" --out "$root/ledger/public.jsonl"
  [[ -f "$work/ledger/resolve.json" ]] && cp "$work/ledger/resolve.json" "$root/ledger/resolve.json"
  if [[ -d "$work/review-public" ]]; then
    rm -rf "$root/review"
    mkdir -p "$root/review"
    cp -R "$work/review-public/." "$root/review/"
  fi
  [[ -f "$work/README.md" ]] && cp "$work/README.md" "$root/README.md"
  $LL public-check "$root/ledger/public.jsonl" $(find "$root" -path "$sealed" -prune -o -type f -name '*.md' -print | sort) | tail -1
  echo "archive/$year: 暗号化 $(wc -l < "$sealed/SHA256SUMS") 件・平文 $(find "$root" -path "$sealed" -prune -o -type f -print | wc -l) 件"
}

open_() {
  local year=${1:?} out=${2:?}; shift 2
  mkdir -p "$out"
  local tgz; tgz=$(mktemp)
  "$DIR/tools/sealbox/dispatch.sh" archive.yml command=open "year=$year" "paths=$*" > "$tgz"
  tar -xzf "$tgz" -C "$out"
  rm -f "$tgz"
  find "$out" -type f | wc -l | xargs echo "復号したファイル:"
}

[[ $# -ge 1 ]] || usage
cmd=$1; shift
case "$cmd" in
  publish) publish "$@" ;;
  open) open_ "$@" ;;
  copy-to-drive) "$DIR/tools/sealbox/dispatch.sh" archive.yml command=copy-to-drive "year=${1:?}" ;;
  *) usage ;;
esac
