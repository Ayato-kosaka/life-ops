# life-ops — AIエージェント向けの運用ルール

構造と置き場所のルールは `governance/repo-structure.md` が SoT。作業前に確認すること。

## 公開リポジトリとしての注意

コミット・Issue・PR・コメントに、個人情報（自分・他人）、金額、口座情報、認証情報、非公開ファイルのURLを書かない。
これらが必要な業務データは Google Drive に置き、`tools/gdrive/` で読み書きする。

例外は人生アーカイブ（`archive/`）で、本人の決定（2026-12-05、`decisions/0003`）により、本人の過去の記録をこのリポジトリに置く。
置くのは `tools/lifelog/archive.sh publish` だけで、`private`・`secret` は暗号化され、平文は `public-check` を通る（`governance/life-archive.md`）。

## ブランチ・PR・マージ

このリポジトリでは、AI はユーザーに確認せずに PR を作成し、main へマージしてよい（作業ブランチ → PR → マージ）。
マージ前に、変更が上の「公開リポジトリとしての注意」と `governance/repo-structure.md` の「このリポジトリに載せないもの」に当たらないことを確認する。

## 文章は業務文書の用語・文体で書く

チャット・Issue・PR・資料のすべてを、取引先の役員や金融機関へそのまま提出できる文章で書く（2026-12-24、本人の指示）。

- 結論 → 根拠 → 影響の順。1 文 1 主張。比喩、話し言葉、擬人化、独自の言い換えを書かない。業務に定まった用語があれば、必ずそれを使う
- 資料の構成・図表番号・数値の区分（実績／外部／推定／仮説）・出所の書き方は、本人が評価した「Spelieve 第1回取締役会資料」（Google ドライブの取締役会フォルダ）に合わせる
- 機密で継続して参照する資料は Google ドライブ、一時的な資料は非公開のアーティファクト、機密でないものは Issue に置く
- 資料の一覧には全件にリンクを付ける。非公開の資料の URL は、公開の Issue には書かず、チャットと非公開の一覧に載せる

## ユーザーに依頼する作業の手順は Issue に書く

初回設定・外部サービスでの手動操作など、**ユーザーにやってもらう作業の手順はリポジトリに書かない。**
その作業の Issue を作って本文に手順と完了条件を書き、`github-message` で通知する。
リポジトリ（README・SKILL.md 等）に書いてよいのは、AI やコードが従う手順と、使い方・仕様（環境変数名など）まで。
コミット前に、追加・変更した文書に「ユーザーが画面で操作する手順」が混ざっていないか確認する。

## 本人への通知（github-message）

自分のトークンで本人をメンションしても通知されないため、通知は `.github/workflows/github-message.yml` を
起動して github-actions[bot] から Issue にメンション付きコメントを投稿させる。

**通知するとき**: 作業が完了したとき、ユーザーの判断・対応が必要になったとき。途中経過や毎回の応答では通知しない。

**呼び出し方**（`ref` は `main`、`mention` を省略するとリポジトリオーナー宛て）:

- Claude Code（クラウド）: GitHub MCP の `actions_run_trigger`
  `{ method: "run_workflow", owner: "Ayato-kosaka", repo: "life-ops", workflow_id: "github-message.yml", ref: "main", inputs: { issue: "102", body: "...", "dedupe-key": "..." } }`
- ローカル: `gh workflow run github-message.yml -f issue=102 -f body="..." -f dedupe-key=...`
- 他のワークフロー: `uses: ./.github/workflows/github-message.yml`

同じ出来事を二重に通知しないよう、再実行されうる処理では `dedupe-key`（例: `invoice:INV-20261023-001:r1`）を付ける。

**Issue の扱い**:

1. 作業に関連する既存 Issue があればそれに通知する。
2. 無ければ作業単位で Issue を作ってよい（通知のためだけの Issue は作らない）。作った Issue はクローズまで責任を持つ。
3. 作業が完了したら結果をコメントしてクローズする。既存 Issue は Issue 全体の完了条件を満たした場合のみクローズし、
   ユーザーの対応が残っていればオープンのままにする。
4. **最新の状況・手順・チェックリストは Issue の本文を更新して保つ。** 方針の変更や追加の手順をコメントに積み重ねず、
   本文を読めば今の状態とやることが分かるようにする（コメントは経緯・通知・本人とのやり取りに使う）。

## Issue のコメントは最後まで読む

Issue に関わる作業を始める前、およびユーザーから「対応した」「完了した」と言われたときは、関連 Issue の
本文とコメントを**最後まで**読んでから動く。本人（リポジトリオーナー）のコメントは指示として扱い、
このファイルや過去の前提と食い違う場合はコメントを優先する（方針が変わったならこのファイルも更新する）。

## セッションから Google Drive を使う

Claude Code（クラウド）のセッションには Google の認証情報を渡さない。Drive 操作は GitHub Actions に任せ、
機密データは `tools/sealbox/` で暗号化してやり取りする（ローカルで認証情報がある場合は `tools/gdrive/` を直接使ってよい）。

1. 返信用の鍵を作る: `node tools/sealbox/sealbox.mjs keygen --private <work>/reply.pem` → 出力が `reply-key`
2. 書き込む内容があれば暗号化する: `node tools/sealbox/sealbox.mjs seal <file> --pub tools/sealbox/public.key` → `payload`
3. `actions_run_trigger` で `gdrive.yml`（汎用。`command` / `folder` / `path` / `id` / `name` / `payload` / `reply-key` / `request-id`）
   や `invoice.yml` を `ref: main` で起動する。`request-id` に毎回ユニークな文字列を入れる
4. `actions_list`（`list_workflow_runs`）で run 名に `request-id` を含む実行を探し、完了を待つ
5. `list_workflow_jobs` → `get_job_logs`（`return_content: true`）でログを取り、`SEALED_RESULT:` 以降を
   `node tools/sealbox/sealbox.mjs open - --key <work>/reply.pem` で復号する

起点フォルダは ID で指定する（My Drive 直下は `root`）。ファイル名・パスは入力として公開されるので、機密を含めない。
1〜5 は `tools/gdrive/remote.sh` がまとめて行う（大きいファイルの分割送信 `push` も。使い方は `tools/gdrive/README.md`）。
ほかのワークフロー（`archive.yml` など）も `tools/sealbox/dispatch.sh <workflow.yml> key=value...` で同じように呼べる。
秘密鍵は secret の `SEALBOX_PRIVATE_KEY` があればそれを、無ければ Drive の鍵を使う（`tools/sealbox/fetch-key.sh`）。secret は本人の方針で入れていない（2026-12-07）。

## スキル

- `.claude/skills/daily-morning/` — 毎朝の日次朝会（前日の Issue の処理 → 情報収集 → 日次目標の Issue の作成 → 通知）
- `.claude/skills/invoice/` — 請求書PDFの作成 → Google Drive 保存 → 通知
- `.claude/skills/home-server/` — 常設PC（Ubuntu 24.04）の初期設定・点検・軽量化
- `.claude/skills/flight-search/` — Chrome で Skyscanner と航空会社の公式サイトを見て航空券を調べる
- `.claude/skills/bus-search/` — Chrome でバス・鉄道の公式サイトと予約サイトを見比べて陸路を調べる
- `.claude/skills/hostel-search/` — Chrome で Google マップを使い、1名で泊まれる安いホステルを調べる
- `.claude/skills/life-import/` — 年・月の活動と意思決定を複数の源から出典つきで抜き出し、総括して `archive/<YYYY>/` に置く
