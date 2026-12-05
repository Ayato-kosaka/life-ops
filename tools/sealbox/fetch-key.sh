#!/usr/bin/env bash
# sealbox の秘密鍵を Google Drive から取ってきて <out> に置く（Actions 用）。
# 既定の置き場（My Drive の life-ops/_keys/sealbox-private.pem）に無ければ、
# 自分が持ち主のファイルから名前で 1 件だけ探す（Drive 上で life-ops フォルダを動かしても止まらないように）。
# 見つけた場所やファイルIDはログに出さない。
set -euo pipefail
out="${1:?usage: fetch-key.sh <out>}"
G="node $(dirname "$0")/../gdrive/gdrive.mjs"
NAME=sealbox-private.pem

if $G get --folder root --path "life-ops/_keys/$NAME" --out "$out" > /dev/null 2>&1; then
  exit 0
fi
hits=$($G find --name "$NAME" --mine)
count=$(jq length <<< "$hits")
if [[ "$count" != 1 ]]; then
  echo "::error::sealbox の秘密鍵（$NAME）が Drive に $count 件あります（1 件のはず）" >&2
  exit 1
fi
$G get --id "$(jq -r '.[0].id' <<< "$hits")" --out "$out" > /dev/null
