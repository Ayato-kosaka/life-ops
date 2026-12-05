#!/usr/bin/env bash
# セッション（Google の認証情報を持たない）から gdrive.yml を呼び、結果を復号して標準出力に出す。
# CLAUDE.md「セッションから Google Drive を使う」の 1〜5 をまとめたもの。gh（REST）が使えること。
#
#   tools/gdrive/remote.sh <command> [key=value ...]        # ls / find / stat / get / mkdir / trash / join
#   tools/gdrive/remote.sh push <local> folder=<id> [path=a/b] [name=<名前>]
#                                                          # 大きいファイルは分けて送り、Drive 側でつなぐ
#   環境変数: GDRIVE_REF（既定 main）、GDRIVE_REPO（既定 Ayato-kosaka/life-ops）
#
# 例: tools/gdrive/remote.sh ls folder=root
#     tools/gdrive/remote.sh get id=<ID> export=application/vnd.openxmlformats-officedocument.spreadsheetml.sheet > a.xlsx
# 入力（ファイル名・パス）は公開ログに出るので機密を含めない。中身は sealbox で暗号化して渡る。
set -euo pipefail

REPO="${GDRIVE_REPO:-Ayato-kosaka/life-ops}"
REF="${GDRIVE_REF:-main}"
DIR="$(cd "$(dirname "$0")/../.." && pwd)"
SB="node $DIR/tools/sealbox/sealbox.mjs"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
LIMIT=60000   # workflow_dispatch の入力は合計 65,535 字まで。鍵やほかの入力の分を残す

# dispatch して終わるまで待ち、SEALED_RESULT を復号して出す（tools/sealbox/dispatch.sh）
call() {
  local cmd=$1; shift
  DISPATCH_REF="$REF" DISPATCH_REPO="$REPO" "$DIR/tools/sealbox/dispatch.sh" gdrive.yml "command=$cmd" "$@"
}

push() {
  local local_file=$1; shift
  local name="" kv rest=()
  for kv in "$@"; do
    if [[ "$kv" == name=* ]]; then name=${kv#name=}; else rest+=("$kv"); fi
  done
  name=${name:-$(basename "$local_file")}
  $SB seal "$local_file" --pub "$DIR/tools/sealbox/public.key" > "$TMP/sealed"
  if (( $(wc -c < "$TMP/sealed") <= LIMIT )); then
    call put "${rest[@]}" "name=$name" "payload=@$TMP/sealed"
    return
  fi
  # 分けて送る。暗号化後に LIMIT に収まる大きさまで、1 つあたりの大きさを下げる
  local size=$(( $(wc -c < "$local_file") / ( $(wc -c < "$TMP/sealed") / LIMIT + 1 ) ))
  local p n=0
  while :; do
    rm -f "$TMP"/part-*
    split -b "$size" -d -a 3 "$local_file" "$TMP/part-"
    local ok=1
    for p in "$TMP"/part-*; do
      $SB seal "$p" --pub "$DIR/tools/sealbox/public.key" > "$p.sealed"
      (( $(wc -c < "$p.sealed") <= LIMIT )) || { ok=0; break; }
    done
    (( ok )) && break
    size=$(( size * 3 / 4 ))
  done
  for p in "$TMP"/part-*[0-9]; do
    call put "${rest[@]}" "name=$name.part-${p##*-}" "payload=@$p.sealed" > /dev/null
    n=$((n + 1))
  done
  call join "${rest[@]}" "name=$name"
}

[[ $# -ge 1 ]] || { sed -n '2,13p' "$0"; exit 2; }
command=$1; shift
if [[ "$command" == push ]]; then push "$@"; else call "$command" "$@"; fi
