# 人生の通史（1998〜2025）

生まれてから、年ごとの取り込み（`archive/<YYYY>/`）が始まる前までの流れを、出典つきで復元したもの。
- 決まり: `governance/life-archive.md`（「人生の通史」）
- 経緯と本人の確認: life-ops#153
- 2026 年は [`archive/2026/`](../2026/)

対象は **1998-12〜2025-12-31**。2026-12-21 に本人の確認を受け、その答え（源 `hearing`）で直してある。全体版は日記（源 `diary`）でも日付を確かめた。

## どこから読むか

| 読みたいもの | 公開版（平文） | 全体版（暗号化） |
|---|---|---|
| 人生の流れ（時代ごとの物語・転機・型・2026 年へ） | `review/summary.md` | `sealed/review/summary.md.sealed`（住まい・人とのつながりを含む） |
| 年表（節目） | `review/timeline.md` | `sealed/review/timeline.md.sealed` |
| 経歴（学び・仕事・作ったもの・配信・身についた力） | `review/career.md` | `sealed/review/career.md.sealed` |
| 人生を管理するうえで大事なこと（コンセプト・人生の設計・価値観・やりたいこと・続け方） | `review/profile.md` | `sealed/review/profile.md.sealed`（健康・人との距離・お金の方針を含む） |
| 材料の濃さ（空白） | `review/gaps.md` | `sealed/review/gaps.md.sealed` |
| 日記の月ごとの要約 | — | `sealed/ledger/diary.months.md.sealed` |
| 本人に確かめること（答えが出たものと、まだ開いているもの） | — | `sealed/review/questions.md.sealed` |
| レコード | `ledger/public.jsonl` | `sealed/ledger/merged.jsonl.sealed`・源ごとの ledger |

- 公開版には、学校名・会社名・住んだ建物や地区・実家の場所・生年月日と、健康・家族・恋愛・内面・お金のことを書いていない。
- 全体版はリポジトリでは暗号化してある。セッションからは `tools/lifelog/archive.sh open life <出力先>` で読む。

## 源

| 源（source_key） | 何を読んだか | 範囲 | レコード |
|---|---|---:|---:|
| `drive-life` | Drive の「人生管理」表（年報・月報・週報・日報・居住・やりたいこと・人生の計画・ガント）、本人が書いたメモワールと人生の時系列の図、ポートフォリオ、人生のコンセプトのワーク、事業計画、卒業研究の資料 | 1998〜2025（2020 年より前は後からの振り返りだけ） | 273 |
| `gmail-early` | Gmail（日記アプリの書き出しを含む） | 2011〜2020 | 73 |
| `gmail-late` | Gmail | 2021〜2025 | 105 |
| `github-past` | GitHub のリポジトリ（MeetUpEnglish・Spelieve・なにこれ・なに食べよ）と、life-ops の 2026 年の記録のうち過去を語ったもの | 2019〜2025 | 132 |
| `streams-2425` | 配信の議事録（live-streaming） | 2024-10〜2025-12 | 263 |
| `hearing` | 確認ページへの本人の答え（2026-12-21）と、そのあとの答え | 1998〜2025 | 30 |
| `diary` | 本人の日記（Evernote。2026-12-22 に取り込み）。**中身は本人の希望で機密**。レコードはすべて暗号化した側だけに置き、公開版には使わない。全文は置かない（原本は Evernote） | 2014〜2024 | 210 |

統合後は 1,029 件（公開 608・非公開 381・秘密 40）。統合の判定は `ledger/resolve.json`。

本人が確かめて、いまも有効なものは `knowledge/life/`（人生の設計・経歴と身についた力）に移した。
