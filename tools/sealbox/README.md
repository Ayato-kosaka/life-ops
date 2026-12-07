# sealbox

公開リポジトリの GitHub Actions と機密データをやり取りするための暗号化CLI（依存なし）。
Claude Code のセッションは認証情報を持たないため、Drive 操作などは Actions に任せ、その入出力をこれで暗号化する。

```bash
node tools/sealbox/sealbox.mjs keygen --private <file> [--public <file>]   # 公開鍵を1行の base64 で出力
node tools/sealbox/sealbox.mjs seal <file|-> --pub <base64 | 鍵ファイル>
node tools/sealbox/sealbox.mjs open <file|-> --key <秘密鍵PEM> [--out <file>]
```

- 方式: RSA-OAEP(SHA-256, 3072bit) で AES-256-GCM の鍵を包む。平文は gzip してから暗号化する。
- **セッション → Actions**: `public.key`（このディレクトリ）で暗号化する。対の秘密鍵は Actions が実行時に `fetch-key.sh` で取得する。
  secret の `SEALBOX_PRIVATE_KEY` があればそれを、無ければ Google Drive の `life-ops/_keys/sealbox-private.pem` を使う（secret は本人の方針で入れていない。2026-12-07）
  （その場所に無ければ、自分が持ち主の同名ファイルを 1 件だけ探す。Drive の中で `life-ops` フォルダを動かしても止まらない）。
- **リポジトリに置く**: 人生アーカイブの `archive/<YYYY>/sealed/` は `public.key` で暗号化したファイル（`tools/lifelog/archive.sh`）。
  鍵は `sealbox-setup` ワークフローで作る。
- **Actions → セッション**: 呼び出し側が毎回 `keygen` で使い捨ての鍵ペアを作り、公開鍵を `reply-key` として渡す。
  Actions は結果をそれで暗号化し、ログの `SEALED_RESULT:` 行に出す。
- workflow_dispatch の入力は合計 65,535 文字まで。暗号化後の payload が収まる大きさ（JSON など。PDF は不可）に限る。

## dispatch.sh（セッションからワークフローを呼ぶ）

```bash
tools/sealbox/dispatch.sh <workflow.yml> [key=value ...] [key=@<file>]   # 結果を復号して標準出力へ
```

使い捨ての鍵を作って `reply-key` に渡し、`request-id` で run を見分けて終わるまで待ち（10 分まで）、`SEALED_RESULT:` を復号する。
呼ばれる側は入力 `reply-key` と `request-id` を受け、run-name の末尾を `request-id` にする（`gdrive.yml`・`archive.yml`）。
`DISPATCH_REF` でブランチを選べる（既定 `main`。ワークフローのファイル自体は main に要る）。

使い方の流れは `CLAUDE.md` の「セッションから Google Drive を使う」。
