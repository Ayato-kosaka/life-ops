#!/usr/bin/env bash
# セッション（認証情報を持たない）から、結果を SEALED_RESULT: 行に出すワークフローを起動し、
# 終わるまで待って結果を復号し、標準出力に出す。gdrive.yml・archive.yml などに共通。gh（REST）が使えること。
#
#   tools/sealbox/dispatch.sh <workflow.yml> [key=value ...] [key=@<file>]
#     key=@<file> はファイルの中身を入力に入れる（暗号化した payload など）
#   環境変数: DISPATCH_REF（既定 main）、DISPATCH_REPO（既定 Ayato-kosaka/life-ops）
#
# 呼ばれる側の決まり: 入力 reply-key（結果を暗号化する公開鍵）と request-id を受け、run-name の末尾を request-id にする。
# 入力は公開ログに出るので機密を含めない（機密は tools/sealbox/public.key で暗号化して渡す）。
set -euo pipefail

[[ $# -ge 1 ]] || { sed -n '2,11p' "$0"; exit 2; }
WF=$1; shift
REPO="${DISPATCH_REPO:-Ayato-kosaka/life-ops}"
REF="${DISPATCH_REF:-main}"
SB="node $(cd "$(dirname "$0")" && pwd)/sealbox.mjs"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

$SB keygen --private "$TMP/reply.pem" > "$TMP/reply.pub"
rid="r$(date +%s%N | tail -c 10)$RANDOM"
args=(-f "ref=$REF" -f "inputs[reply-key]=$(cat "$TMP/reply.pub")" -f "inputs[request-id]=$rid")
for kv in "$@"; do
  k=${kv%%=*} v=${kv#*=}
  if [[ "$v" == @* ]]; then args+=(-F "inputs[$k]=$v"); else args+=(-f "inputs[$k]=$v"); fi
done
gh api -X POST "repos/$REPO/actions/workflows/$WF/dispatches" "${args[@]}" > /dev/null

run="" state=""
for _ in $(seq 1 120); do
  sleep 5
  read -r run state < <(gh api "repos/$REPO/actions/workflows/$WF/runs?per_page=20" \
    --jq ".workflow_runs[] | select(.name | endswith(\" $rid\")) | \"\(.id) \(.status)/\(.conclusion)\"" | head -1) || true
  [[ "$state" == completed/* ]] && break
done
[[ -n "$run" ]] || { echo "error: $WF の run が見つかりません（$rid）" >&2; exit 1; }
[[ "$state" == completed/* ]] || { echo "error: $WF が 10 分で終わりません（run $run）" >&2; exit 1; }

job=$(gh api "repos/$REPO/actions/runs/$run/jobs" --jq '.jobs[0].id')
gh api "repos/$REPO/actions/jobs/$job/logs" > "$TMP/log"
if [[ "$state" != completed/success ]] || ! grep -q 'SEALED_RESULT:' "$TMP/log"; then
  echo "error: $WF が失敗しました（run $run: $state）" >&2
  grep -E '::error::| error: ' "$TMP/log" | grep -v REPLY_KEY | tail -3 >&2
  exit 1
fi
grep -o 'SEALED_RESULT:.*' "$TMP/log" | tail -1 | sed 's/^SEALED_RESULT://' | tr -d '\r' | $SB open - --key "$TMP/reply.pem"
