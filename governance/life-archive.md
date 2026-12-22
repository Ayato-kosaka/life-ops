# 人生アーカイブ（Life Archive）の設計

過去の活動・経験・思考・成果・意思決定を、出典つきで復元して残すための決まり。
年の振り返り（例：2026年）を最初の利用とし、過去の年・これからの月を同じ形で足していく。
手順は `.claude/skills/life-import/`、道具は `tools/lifelog/`、レコードの形は `tools/lifelog/schema.json`、
置き場をこう決めた理由は `decisions/0003-life-archive-in-repo-with-sealed-private.md`。

## 置き場

**このリポジトリの `archive/<YYYY>/` を正とする。** 公開してよいものは平文で、それ以外は暗号化して同じ年のフォルダに置く。

| 置き場 | 置くもの | 形 |
|---|---|---|
| `archive/<YYYY>/review/` | 年の成果物の**公開版**（`public` のレコードだけで作ったもの） | 平文の Markdown |
| `archive/life/` | 生まれてからの通史（年ごとの取り込みより前の時期）。形は年のフォルダと同じ | 同上 |
| `archive/<YYYY>/ledger/public.jsonl` | 統合したレコードのうち `public` で、`public-check` に当たらないもの | 平文の JSONL |
| `archive/<YYYY>/ledger/resolve.json` | 重複・予定と実績の結びつけの判定（id だけ） | 平文 |
| `archive/<YYYY>/sealed/` | 源ごとの ledger・統合後の全レコード・成果物の**全体版**（`private` `secret` を含む） | `tools/sealbox` で暗号化（`<元の名前>.sealed`） |
| Drive の `life-ops/archive/raw/<YYYY>/<source>/` | 元データ（書き出したファイル。大きい・他人の情報を含む） | 書き出したまま |
| Drive の `life-ops/archive/<YYYY>/review/` | 全体版の成果物を本人が読むための**写し**（正はリポジトリ） | `archive.sh copy-to-drive` で作る |
| `decisions/` `knowledge/` | 成果物のうち本人が「残す」と決めた決定・知識 | 各レイヤーの形 |
| GitHub Issues | 本人が「続ける」と決めた未完了タスク、本人へのヒアリング | — |

- 暗号化は `tools/sealbox/public.key` で行う（セッションでもできる）。復号できるのは Actions だけで、
  秘密鍵は secret の `SEALBOX_PRIVATE_KEY`、無ければ Drive の `life-ops/_keys/` から取る（`tools/sealbox/fetch-key.sh`）。secret は本人の方針で入れていない（2026-12-07）。
- セッションが暗号化したファイルを読むときは `tools/lifelog/archive.sh open`（`archive.yml` が復号し、使い捨ての鍵で暗号化し直して返す）。
- 元データはリポジトリに入れない（大きく、他人の発言や口座の番号をそのまま含むため）。リポジトリには、そこから抜き出したレコードを置く。

## archive/ の構造

```
archive/
├── README.md                        # 読み方・年の一覧
└── <YYYY>/
    ├── README.md                    # その年の源の一覧（何を・いつからいつまで・何件）と空白、成果物への入口
    ├── review/                      # 公開版（平文）
    │   ├── summary.md               # 総括（数字・年の物語・目標と実績・判断の変遷・学び・年末に続いているもの）
    │   ├── timeline.md  goals.md  decisions.md  learnings.md  open-items.md  handover-<翌年>.md  gaps.md
    │   ├── reflection-prompt.md     # 音声で一年を振り返るためのプロンプト（ひな形は prompts/annual-reflection.md）
    │   ├── months/<YYYY-MM>.md      # その月の物語 ＋ その月の全レコード
    │   └── records/                 # 道具が書いた全件の一覧（目標・決定・学び・未完了）
    ├── ledger/
    │   ├── public.jsonl             # 公開してよいレコード
    │   └── resolve.json             # 統合の判定
    └── sealed/                      # 暗号化。平文の木と同じ並びで、名前の末尾に .sealed
        ├── SHA256SUMS               # 平文の sha256（変わっていないファイルを暗号化し直さないため）
        ├── ledger/<source_key>.jsonl.sealed  <source_key>.coverage.md.sealed  <source_key>.questions.md.sealed
        ├── ledger/merged.jsonl.sealed
        └── review/…（全体版の成果物。公開版に無い places・contradictions・questions・knowledge-candidates も）.sealed
```

- 年はフォルダで切る。過去の年を足すときも、来年も、同じ形のフォルダを 1 つ増やすだけにする。
- 生まれてからの流れ（通史）は `archive/life/` に置く（下の「人生の通史」）。
- 月ごとに足すときは、その月の分を源ごとの ledger に追記し、統合と成果物を作り直して `archive.sh publish` で置き直す。
- `archive/` に置くのは `archive.sh publish` だけにする（手で平文を置かない）。publish は検査・`public-check`・暗号化をまとめて行う。

## 人生の通史（archive/life/）

年のフォルダとは別に、**生まれてから今までの流れ**を 1 か所にまとめる。年ごとの取り込みが無い時期（子どものころ・学生・会社員）を、
本人の記録（Drive の表・Gmail・GitHub・配信の議事録）と本人への確認で埋め、年をまたぐ経歴・転機・技能・価値観を通して読めるようにする。

- 形は年のフォルダと同じ（`README.md`・`review/`・`ledger/public.jsonl`・`sealed/`）。置くのは `archive.sh publish <work-dir> life` だけ。
- 統合は `lifelog.mjs merge` を `--year` なしで行う（統合後の id は最も古い年の `L1998-<8桁>` になり、`cite-check` がそのまま引ける）。
- 範囲は、年ごとの取り込み（`archive/<YYYY>/`）が始まる前まで（いまは 1998〜2025）。年のフォルダができた年は、通史には要約と入口だけを書く。
- 成果物（`review/`）:
  - `summary.md` — 人生の流れ（時代ごとの物語・転機・住まいと居場所の流れ）
  - `timeline.md` — 年表（節目だけ）
  - `career.md` — 学び・仕事・作ったもの・身についた技能の経歴
  - `profile.md` — 人生を管理するうえで大事なこと（価値観・人生のコンセプト・好きなこと・強みと弱み・続け方・夢）
  - `questions.md` — 本人に確かめること（全体版だけ）・`gaps.md` — 材料の無い時期
- **学校名・会社名・住んだ建物や地区・実家の場所・生年月日は本人を特定できるので `private` にする**（本人の方針。2026-12-21）。
  公開版は「大学で情報工学」「新卒で IT コンサルの会社」のように一般名で書き、固有名詞は暗号化した全体版にだけ書く。
- **日記（源 `diary`。Evernote）から抜いたレコードは、すべて `private` 以上にする**（本人の方針。2026-12-21）。
  公開版には日記の中身も、日記で分かった日付も書かない。全文はリポジトリに置かない（原本は Evernote）。
- 本人が確かめて「残す」と言った知識は `knowledge/` に移す（公開してよい部分だけ）。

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

## 平文で置いてよいかの判定

平文（`review/`・`ledger/public.jsonl`）・Issue・PR に出すものは、必ず次を通す。`archive.sh publish` は 1 と 2 を自動で行う。

1. `sensitivity: public` のレコードから作ったものだけ。
2. `node tools/lifelog/lifelog.mjs public-check <ファイル>` が 0 件（金額・連絡先・番号らしき数字・private/secret）。
3. 他人が特定できる書き方・いまいる場所が分かる書き方（滞在先の名前・当日の居場所）になっていない。
   旅・移動（`area: travel`）の出来事と予定のうち、置く日の前後 14 日にかかるものは `public.jsonl` にも公開版にも出さない
   （`archive.sh publish` が `lifelog.mjs filter --hold-travel` で外す。次に置き直したときに出る）。成果・数値・知識・学びは外さない。

迷ったら `sealed/` に入れる。暗号化したものは後から平文にできるが、公開したものは取り消せない。

## 既存の運用とのつながり

- 年間目標・月次目標・日次目標・カウンセリングの Issue は、この ledger の源の 1 つ（`lifeops-issues`）。
- 2026-06-15 より前の振り返りは Drive の「人生管理」表（日報・週報・月報・年報）にある（源 `drive-sheets`）。
- 年の成果物から生まれた「続ける」タスクは通常の Issue に、確定した決定は `decisions/` に、知識は `knowledge/` に移す。
