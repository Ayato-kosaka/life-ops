# 2026 年の人生アーカイブ

2026 年の活動・経験・思考・成果・意思決定を、出典つきで復元したもの。
- 決まり: `governance/life-archive.md`
- 作り方: `.claude/skills/life-import/`
- 経緯と本人へのヒアリング: life-ops#139

対象は **2026-01-01〜12-05**。12 月の残りは年明けに同じ形で足す。

## どこから読むか

| 読みたいもの | 公開版（平文） | 全体版（暗号化） |
|---|---|---|
| 総括（数字・年の物語・目標と実績・判断の変遷・学び・年末に続いているもの） | `review/summary.md` | `sealed/review/summary.md.sealed` |
| 年表（節目） | `review/timeline.md` | `sealed/review/timeline.md.sealed` |
| 月別（物語と全レコード） | `review/months/` | `sealed/review/months/` |
| 目標と実績・全方位の評価 | `review/goals.md` | `sealed/review/goals.md.sealed` |
| 意思決定の変遷 | `review/decisions.md` | `sealed/review/decisions.md.sealed` |
| 知識と学び・続け方 | `review/learnings.md` | `sealed/review/learnings.md.sealed`（健康・回復を含む） |
| やり残したことの棚卸し（続ける・やめるは決めていない） | `review/open-items.md` | `sealed/review/open-items.md.sealed` |
| 年末に続いているもの・決まっている予定 | `review/handover-2027.md` | `sealed/review/handover-2027.md.sealed` |
| 音声で一年を振り返るためのプロンプト | `review/reflection-prompt.md` | `sealed/review/reflection-prompt.md.sealed` |
| 本人の振り返り 第 1 回（12/18）の整理・記録との照合 | `review/reflection-1.md` | `sealed/review/reflection-1.md.sealed` |
| 振り返りの第 2 回（最後の回。2027 年の目標まで）に渡すプロンプト | `review/reflection-prompt-2.md` | `sealed/review/reflection-prompt-2.md.sealed` |
| 本人の振り返り 第 2 回（最後の回・12/26）の整理・記録との照合 | `review/reflection-2.md` | `sealed/review/reflection-2.md.sealed` |
| 材料の濃さ（空白） | `review/gaps.md` | — |
| 居場所・源どうしの食い違い・本人に聞くこと・知識の候補 | — | `sealed/review/places.md` `contradictions.md` `questions.md` `knowledge-candidates.md`（各 `.sealed`） |
| レコード | `ledger/public.jsonl` | `sealed/ledger/merged.jsonl.sealed`・源ごとの ledger |

- 全体版はリポジトリでは暗号化してある。本人が読むための写しは Drive の `life-ops/archive/2026/review/` にある。セッションからは `tools/lifelog/archive.sh open 2026 <出力先>` で読む。
- 公開版には健康・家族・恋愛・内面・お金・仕事の相手のことを書いていない。いまの居場所に近い旅・移動のレコードは、時期が過ぎて置き直すまで出していない。

## 源

| 源（source_key） | 何を読んだか | 2026 年の範囲 | レコード |
|---|---|---|---:|
| `lifeops-issues` | life-ops の Issue（年間・月・週・日の目標、カウンセリング、旅の台帳） | 6/15〜12/2（1〜5 月は後からの振り返りだけ） | 454 |
| `drive-sheets` | Drive の「人生管理」表（日報・週報・月報・年報・やりたいこと）、旅の表、チケット | 月報 1〜5 月、日報 3/10〜4/4、滞在は 10/26 まで | 271 |
| `streams-h1` `streams-h2` | 配信の議事録（live-streaming） | 1/1〜12/4、391 本 | 367＋349 |
| `island-ops` | live-streaming の運営記録（本人の判断・指摘・島のデータ） | 主に 9 月から | 183 |
| `nanitabeyo` | なに食べよの Issue・PR・決着済みの判断 | 1/1〜12/5（10 月半ばから薄い） | 219 |
| `work-technorocky` | 受託の仕事（リポジトリ・協力者の画面・Slack・仕事のカレンダー） | 7/24 から | 508 |
| `gmail` | 個人の Gmail（予約・移動・カード利用・振込のお知らせ） | 通年 | 97 |
| `docomo-bank` | 銀行の入出金明細（本人が添付した CSV） | 1〜11 月 | 17 |
| `sony-bank` | ソニー銀行の入出金明細（円・外貨。EC2 の Chrome から） | 1/2〜12/5 | 53 |
| `wise` | Wise の明細（JPY・USD・RON。ほか 16 通貨は取引 0） | 1/1〜12/5 | 59 |
| `whatsapp` | WhatsApp のトーク（EC2 の WhatsApp Web から。端末から同期した分だけ） | 2/2〜12/6（9/8 より前はトーク 1 件が欠ける。1 月は 0 通） | 101 |
| `hearing` | 本人へのヒアリングの答え（life-ops#139 とチャット）と、本人の振り返り（ChatGPT の音声、12/18 第 1 回・12/26 第 2 回） | 2026-12-05・12-07・12-18・12-26 | 79 |
| `factcheck` | 本人が挙げた確かめ先で調べ直した事実（配信のアーカイブの日付・配信サイトの月別表・アプリの利用者の統計） | 2026-12-07 | 9 |

源をまたいで統合したあとは 2,684 件で、うち公開してよいものが約 1,500 件（銀行の明細と WhatsApp はすべて暗号化する側）。統合の判定は `ledger/resolve.json` にある。
- 同じ事実の束ね: 69
- 予定と実績・確かめ直した事実とのつながり: 152
- 年表の節目: 121

本人が確かめた続け方（持続的に走る方法）は、リポジトリの `knowledge/health/sustainable-pace.md` に移した。

## まだ入っていないもの

- Instagram の DM（書き出しはできている。落とす前のパスワード待ち）
- WhatsApp の 9/8 より前の一部（スマホにしか無い）
- 紙のノート・スマホのメモ・写真

材料の無い月・領域は `review/gaps.md` にある。
