# 人生アーカイブ（Life Archive）の設計

過去の活動・経験・思考・成果・意思決定を、出典つきで復元して残すための決まり。
年の振り返り（例：2026年）を最初の利用とし、過去の年・これからの月を同じ形で足していく。
手順は `.claude/skills/life-import/`、道具は `tools/lifelog/`、レコードの形は `tools/lifelog/schema.json`。

## 置き場は 2 つに分ける

このリポジトリは公開なので、**人生の中身は Google Drive に置き、リポジトリには「やり方」だけを置く。**

| 置き場 | 置くもの | 置かないもの |
|---|---|---|
| Drive の `life-ops/archive/`（非公開） | 元データ・レコード（ledger）・年の成果物（年表・月別など） | — |
| このリポジトリ（公開） | 手順（スキル）・道具・スキーマ・この決まり | 元データ・ledger・成果物の本文 |
| このリポジトリの `decisions/` `knowledge/` | 成果物のうち、**本人が公開してよいと決めた**決定・知識だけ（`public-check` を通す） | 金額・健康・家族・他人に関わるもの |
| GitHub Issues | 本人が「続ける」と決めた未完了タスク、本人へのヒアリング | 過去の予定をそのまま写したもの |

## Drive の構造

```
life-ops/archive/
├── raw/<YYYY>/<source>/          # 元データ。書き出したまま置き、改変しない（MANIFEST.json に出どころ）
├── ledger/<YYYY>/
│   ├── <source_key>.jsonl        # 源ごとに抜き出したレコード
│   ├── <source_key>.coverage.md  # その源で読んだ範囲と空白
│   ├── resolve.json              # 源をまたいだ重複・予定と実績の結びつけの判定
│   └── merged.jsonl              # 統合した 1 本（tools/lifelog merge の出力）
└── reviews/<YYYY>/               # 年の成果物（tools/lifelog render の下書き＋AI と本人で仕上げる）
    ├── summary.md                # 総括（年の物語・判断軸ごとの評価・2027年への引き継ぎ）
    ├── timeline.md  goals.md  decisions.md  learnings.md  open-items.md  gaps.md  questions.md
    └── months/<YYYY-MM>.md
```

- 年はフォルダで切る。過去の年を足すときも、来年も、同じ形のフォルダを 1 つ増やすだけにする。
- 月ごとに足すときは、その月の分を源ごとの ledger に追記し、`merged.jsonl` と成果物を作り直す。
- `raw/` の `MANIFEST.json` には、ファイルごとに `source`（どこから）・`exported_at`・`period`・`sha256`・`how`（どう書き出したか）を書く。

## レコードの決まり

1. **元データを改変しない。** 抜き出しは ledger に書き、`sources[].quote` に原文を残す。
2. **事実・本人の発言・AI の推測を分ける**（`epistemic`: `fact` / `self_statement` / `ai_inference`）。迷ったら弱い方。
3. **予定・希望を実績にしない。** 予定・目標・アイデアは `status` を持ち、実行は別のレコードで書いて `link:` で結ぶ。
   過去の「やる」は、いまの意思ではない。未完了の候補は本人が「続ける／やめる」を決めるまで Issue にしない。
4. **矛盾と変遷を消さない。** 決定が変わったら新しいレコードに `decision.supersedes` を書く。源ごとの食い違いは統合時に `variants` に残す。
5. **日付と出典を保つ。** 分からない日付は推測で埋めず `unknown` にして本人に聞く。出典の無いレコードは置かない。
6. **重さを付ける**（`sensitivity`）。`public` 公開してよい／`private` 健康・家族・恋愛・内面／`secret` 金額・口座・他人の素性。
   金額は `secret` にし、summary には書かない（数字は元データで見る）。他人は役割で書く。
7. **無いことを書く。** 材料の無い月・領域は `gaps.md` に出す。0 件は「何もなかった」ではなく「材料が無い」。

## 公開してよいかの判定

リポジトリ・Issue・PR に何かを出す前に、必ず次を通す。

1. 出すのは `sensitivity: public` のレコードから作ったものだけ。
2. `node tools/lifelog/lifelog.mjs public-check <出すファイル>` が 0 件。
3. 他人が特定できる書き方・旅の現在地が分かる書き方になっていない。

## 既存の運用とのつながり

- 年間目標・月次目標・日次目標・カウンセリングの Issue は、この ledger の源の 1 つ（`lifeops-issues`）。
- 2026-06-15 より前の振り返りは Drive の「人生管理」表（日報・週報・月報・年報）にある（源 `drive-sheets`）。
- 年の成果物から生まれた「続ける」タスクは通常の Issue に、確定した決定は `decisions/` に、知識は `knowledge/` に移す。
