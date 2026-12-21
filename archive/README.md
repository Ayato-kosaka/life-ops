# archive — 人生アーカイブ

過去の活動・経験・思考・成果・意思決定を、出典つきで年ごとに残す場所。決まりは `governance/life-archive.md`。

- `<YYYY>/review/` — 年の成果物の公開版（総括・年表・月別・目標と実績・判断の変遷・学び・未完了の候補・空白）
- `<YYYY>/ledger/public.jsonl` — 公開してよいレコード（形は `tools/lifelog/schema.json`）
- `<YYYY>/sealed/` — 暗号化した全体版（源ごとのレコード・private と secret を含む成果物）。読み方は下

置くのは `tools/lifelog/archive.sh publish` だけ。手で平文を足さない。

## 暗号化したものを読む

- セッション: `tools/lifelog/archive.sh open <YYYY> <出力先> [sealed/ からのパス...]`（Actions が復号して、使い捨ての鍵で暗号化し直して返す）
- 本人: `tools/lifelog/archive.sh copy-to-drive <YYYY>` で、全体版の成果物の写しが Drive の `life-ops/archive/<YYYY>/review/` に置かれる

## 人生の通史

[`life/`](life/) — 生まれてから、年ごとの取り込みが始まる前（いまは 2025 年末）までの流れ。時代ごとの物語・年表・経歴・人生を管理するうえで大事なこと。
形は年のフォルダと同じで、学校名・会社名・住まいなどの固有名詞は暗号化した全体版にだけある。

## 年の一覧

| 年 | 範囲 | 入口 |
|---|---|---|
| 2026 | 1/1〜（取り込み中） | [`2026/`](2026/) |
