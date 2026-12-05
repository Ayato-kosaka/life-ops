# lifelog

人生アーカイブの ledger（JSONL。1 行 1 レコード）を扱う CLI。依存なし（Node 18 以上）。
決まりは `governance/life-archive.md`、レコードの形は `schema.json`、手順は `.claude/skills/life-import/`。

```bash
node tools/lifelog/lifelog.mjs validate <ledger.jsonl...>          # 形と決まりの検査（エラーで終了コード 1）
node tools/lifelog/lifelog.mjs dupes    <ledger.jsonl...> [--min 0.3]   # 源をまたいだ重複の候補（JSON）
node tools/lifelog/lifelog.mjs merge    <ledger.jsonl...> --out merged.jsonl [--resolve resolve.json] [--year 2026]
node tools/lifelog/lifelog.mjs coverage <merged.jsonl> --year 2026  # 月 × 領域の件数と空白（Markdown）
node tools/lifelog/lifelog.mjs render   <merged.jsonl> --year 2026 --out <dir> [--max-sensitivity private]
node tools/lifelog/lifelog.mjs filter   <ledger.jsonl...> --max-sensitivity public [--hold-travel <from>..<to>] [--out <file>]
                                                                     # 公開してよいものだけ（--hold-travel: その期間の旅・移動は保留）
node tools/lifelog/lifelog.mjs public-check <file...>                # 公開前の検査（金額・連絡先・番号・private/secret）
node tools/lifelog/lifelog.mjs cite-check <file.md...> --ledger merged.jsonl [--public public.jsonl] [--strip]
                                                                     # 文書が引く [id] が ledger にあるか・公開版が非公開を引いていないか

tools/lifelog/archive.sh publish <work-dir> <YYYY>     # 検査して archive/<YYYY>/ に置く（private・secret は暗号化）
tools/lifelog/archive.sh open <YYYY> <out-dir> [paths] # 暗号化したものを Actions で復号して受け取る
tools/lifelog/archive.sh copy-to-drive <YYYY>          # 全体版の成果物の写しを Drive に置く（本人が読む用）
```

`publish` の `<work-dir>` は `ledger/`（源ごとの `*.jsonl` `*.coverage.md` `*.questions.md`、`merged.jsonl`、`resolve.json`）・
`review/`（全体版）・`review-public/`（公開版）・`README.md`（その年の源の表と入口）。置く先の形は `governance/life-archive.md`。
`review/` と `review-public/` は `.claude/skills/life-import/assemble.py` で組み立てる。
旅・移動の出来事と予定のうち、置く日の前後 14 日にかかるものは平文に出さない（`HOLD_TRAVEL=<from>..<to>` で変えられる）。

## 重複の扱い

- `dupes` は**候補を出すだけ**。言い回しの違う同じ事実と、「予定」と「その結果」は機械では見分けられない。
  候補を読んで `resolve.json` を書く:

  ```json
  {
    "merge": [["lifeops-issues-0034", "streams-h2-0152"]],
    "link": [["lifeops-issues-0127", "streams-h2-0004"]],
    "keep_apart": [["nanitabeyo-0034", "streams-h1-0160"]]
  }
  ```

  `milestone`（id の配列）を足すと、統合後のレコードに `@timeline` タグが付き、`timeline.md` はそれだけを並べる（無ければ節目になる種類を全部）。
  `merge` は同じ事実を 1 件に束ねる（出典は全部残し、食い違う記述は `variants` に残す）。
  `link` は予定・目標と実績を別のレコードのまま `link:` タグで結ぶ。`keep_apart` は自動で束ねないようにする。
- `merge` は、種類が同じで日付が重なり、似ている度合いが `--auto`（既定 0.8）以上のものだけを自動で束ねる。

## render の出力

`timeline.md`（節目だけの年表）・`months/<YYYY-MM>.md`・`goals.md`（目標と結んだ実績）・`decisions.md`（変遷つき）・
`learnings.md`・`open-items.md`（未完了の候補。本人が続けるか決める）・`gaps.md`・`questions.md`。
どれも**下書き**で、総括の文章は AI と本人で書く。`--max-sensitivity public` で公開版（`review-public/`）を作り、
全体版（`review/`）は既定の `private` まで（`secret` の本文は伏せる）で作る。
