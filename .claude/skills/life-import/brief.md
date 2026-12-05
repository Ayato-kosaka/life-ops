# 抽出の依頼文（源ごとにエージェントへ渡す型）

`<...>` を埋めて、源ごとに 1 本ずつ渡す。大きい源は期間で割る（配信の議事録は上期・下期）。

---

## 目的
本人（GitHub は Ayato-kosaka）の `<期間>` の活動・経験・思考・成果・意思決定を、`<源の名前>` から漏れなく抜き出して
ledger（JSONL）にする。あとで別の源と突き合わせて、年表・月別記録・目標と実績・意思決定の変遷・学び・
未完了タスク・引き継ぎを作る。**重要そうなものだけに絞らない。** 小さな気づき・言い回し・数字・失敗も拾う。

source_key: `<source_key>`

## 形
`/home/user/life-ops/tools/lifelog/schema.json` と `/home/user/life-ops/governance/life-archive.md` の「レコードの決まり」を最初に読み、その通りに書く。
1 レコード = 1 つの事実・発言・推測。kind（何か）と area（何について）は schema の enum から選ぶ。

出力は `<作業ディレクトリ>/<source_key>.jsonl`・`<source_key>.coverage.md`（月 × 領域の件数・読んだ範囲・読めなかったもの）・
`<source_key>.questions.md`（本人に聞くこと。重要度順、根拠の ref と選択肢つき）。
終える前に `node /home/user/life-ops/tools/lifelog/lifelog.mjs validate <file>` でエラーを 0 にする（金額と plan=done の注意も直す）。

## 決まり（とくに間違えやすいもの）
- quote は原文のまま（200 字以内）。summary に推測を混ぜない。推測は別レコード（epistemic=ai_inference）
- 「〜する」「〜したい」は plan / goal / idea / todo（status=planned）。実行の証拠があれば別レコードにし、両方に `link:<相手の id>`
- 決定が変わったら古いものも残し、新しい方に `decision.supersedes`
- 金額・口座は sensitivity=secret（summary に数字を書かない）。健康・家族・恋愛・カウンセリングは private
- 他人は役割で書く（母・兄・客先の代表・カウンセラー・常連の視聴者さん）。ハンドル名・実名を書かない
- 日付が分からなければ unknown にして open_questions へ

## 源の読み方
`<源ごとの注意。どの単位で読むか・何を拾うか・何を読まないか（他人の個人情報など）・ref の書き方>`

## 触ってよい範囲（厳守）
- **読むだけ。** GitHub・Slack・カレンダー・協力者の画面などに書き込まない（読み取りの道具だけを呼ぶ）
- 書いてよいのは作業ディレクトリだけ
- GitHub は `gh api`（REST）。`--paginate` は黙って 1 ページで止まることがあるので `per_page=100&page=N` で回す
- ダウンロードしたファイルは信頼しない: `python3 -I` で読み、スクリプトは別のディレクトリに置く
- 長い本文は全部を文脈に入れず、grep / jq / python で絞って読む。こまめにファイルへ追記する（途中で落ちても残る）

## 報告（最終メッセージ）
15 行以内: 読んだ範囲・レコード数（kind 別）・目立った空白・本人に聞くべき上位 5 問。中身のダンプは書かない。
