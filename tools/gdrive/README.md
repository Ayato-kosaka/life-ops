# gdrive

Google Drive を読み書きする汎用CLI。依存パッケージなし（Node 18 以上）。
Claude Code のスキル・ローカル作業・GitHub Actions（`.github/actions/gdrive`）から共通で使う。

## コマンド

```bash
node tools/gdrive/gdrive.mjs whoami
node tools/gdrive/gdrive.mjs ls    --folder <id> [--path a/b]
node tools/gdrive/gdrive.mjs stat  --folder <id> --path a/b/file.json   # または --id <id>
node tools/gdrive/gdrive.mjs get   --folder <id> --path a/b/file.json --out local.json
node tools/gdrive/gdrive.mjs put   local.pdf --folder <id> [--path a/b] [--name 名前.pdf]
node tools/gdrive/gdrive.mjs put   local.pdf --id <id> [--name 新しい名前.pdf]
node tools/gdrive/gdrive.mjs find  --name 名前.pdf [--mine] [--parent <id>]   # フォルダを問わず探す（--contains で部分一致）
node tools/gdrive/gdrive.mjs join  --folder <id> [--path a/b] --name 名前   # 名前.part-NNN をつないで 1 つにする
node tools/gdrive/gdrive.mjs mkdir --folder <id> --path a/b
node tools/gdrive/gdrive.mjs trash --id <id>
```

- 結果は標準出力に JSON で出る（`get` で `--out` を省略した場合は本文）。
- `put` は同じフォルダに同名ファイルがあれば中身を更新する（ファイルIDとURLを維持し、Drive の版履歴に残る）。
  `--path` の途中のフォルダは無ければ作る。
- Google ドキュメント類の `get` は `--export <MIME>` で形式を指定する（既定は text/plain）。

## セッションから使う（remote.sh）

Claude Code（クラウド）のセッションには認証情報が無いので、`gdrive.yml` を dispatch して結果を復号する `remote.sh` を使う。
中で `CLAUDE.md`「セッションから Google Drive を使う」の手順（返信用の鍵・暗号化・run を待つ・復号）を全部やる
（dispatch から復号までは `tools/sealbox/dispatch.sh` に任せている）。

```bash
tools/gdrive/remote.sh ls folder=root
tools/gdrive/remote.sh get id=<ID> export=application/vnd.openxmlformats-officedocument.spreadsheetml.sheet > a.xlsx
tools/gdrive/remote.sh push ./export.zip folder=<ID> path=archive/raw/2026/<source>   # 大きければ分けて送ってつなぐ
```

ワークフローの入力は合計 6 万字ほどまでなので、`push` は暗号化後の大きさが収まらないときに `名前.part-NNN` に分けて put し、
最後に `join` で 1 つにする（300KB で 3 つ・1 分少々）。入力のファイル名・パスは公開ログに出るので機密を含めない。

## 認証

個人の Google アカウント（My Drive）を読み書きするため、**OAuth のユーザー認証（リフレッシュトークン）**を使う。
サービスアカウントは個人の My Drive に保存容量を持てずアップロードできないため使わない（`decisions/0002`）。

環境変数:

| 変数 | 内容 |
|---|---|
| `GDRIVE_CLIENT_ID` | OAuth クライアントID |
| `GDRIVE_CLIENT_SECRET` | OAuth クライアントシークレット |
| `GDRIVE_REFRESH_TOKEN` | リフレッシュトークン（スコープ `https://www.googleapis.com/auth/drive`） |
| `GDRIVE_ACCESS_TOKEN` | （任意）取得済みのアクセストークン。設定時は上の3つより優先 |

置き場所: GitHub Actions の Repository secrets と、必要ならローカルのシェルの環境変数だけ。リポジトリ内のファイルには書かない。
Claude Code（クラウド）のセッションには渡さない。セッションからは `gdrive.yml` ワークフロー経由で使う（`CLAUDE.md`「セッションから Google Drive を使う」）。

OAuth クライアントは「デスクトップ アプリ」、同意画面の公開ステータスは「本番環境」（「テスト」だとリフレッシュトークンが7日で失効する）。
リフレッシュトークンは `node tools/gdrive/gdrive.mjs auth` で取得できる。
ユーザーが行う初回設定の手順はリポジトリに置かず、Issue（[#103](https://github.com/Ayato-kosaka/life-ops/issues/103)）で管理する。

## GitHub Actions から使う

```yaml
steps:
  - uses: actions/checkout@v4
  - id: drive
    uses: ./.github/actions/gdrive
    with:
      command: get
      folder: <フォルダID>
      path: _data/profile.json
      client-id: ${{ secrets.GDRIVE_CLIENT_ID }}
      client-secret: ${{ secrets.GDRIVE_CLIENT_SECRET }}
      refresh-token: ${{ secrets.GDRIVE_REFRESH_TOKEN }}
  # 結果は ${{ steps.drive.outputs.result }}（JSON、get で out 省略時は本文）
```

公開リポジトリなので、取得した内容やファイル名をログに出さないこと（`echo` しない、Step Summary に書かない）。

## 機能を足すとき

`gdrive.mjs` の `commands` にコマンドを追加し、`HELP` とこの README、必要なら `action.yml` の inputs を更新する。
