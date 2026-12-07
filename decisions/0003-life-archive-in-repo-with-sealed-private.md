# 0003. 人生アーカイブはリポジトリの archive/ に置き、公開しないものは暗号化して同じ場所に置く

- ステータス: 承認
- 決定日: 2026-12-05
- 関連: [life-ops#139](https://github.com/Ayato-kosaka/life-ops/issues/139)
- 前提が変わったら見直す条件: sealbox の方式（RSA-3072 / AES-256-GCM）に弱点が見つかった／リポジトリを非公開にした／暗号化したファイルの量で clone が重くなった

## 決定

1. 人生アーカイブ（源ごとのレコード・統合したレコード・年の成果物）は**このリポジトリの `archive/<YYYY>/` を正**とする。
2. `public` のレコードと、そこから作った成果物は平文で置く。`private`（健康・家族・恋愛・内面）と `secret`（金額・口座・他人の素性）を含むものは
   `tools/sealbox` で暗号化して `archive/<YYYY>/sealed/` に置く。復号は Actions（`archive.yml`）だけが行い、呼び出し側の使い捨ての鍵で暗号化し直して返す。
3. 秘密鍵は GitHub の secret `SEALBOX_PRIVATE_KEY` を優先し、無ければ従来どおり Drive の `life-ops/_keys/` から取る。
   （2026-12-07 本人の方針）secret は入れない。鍵は Drive のものだけを使う。secret を入れる作業を本人に頼まない。
4. 元データ（書き出したファイル）は Drive の `life-ops/archive/raw/` に置き、リポジトリには入れない。

## 背景と選択肢

2026年の人生データの取り込み（#139）で置き場を決める必要があった。本人の回答（2026-12-05）は
「全て公開リポジトリで良い。不安なら暗号化して、GitHub secret に復号キーを入れる。Actions で復号したものを公開キーで暗号化すれば Claude Code から読める」。

- Drive だけに置く案（当初の設計）: 非公開だが、セッションから読むたびに Drive を経由し、差分の履歴も残らない。採らない。
- 全部を平文で公開する案: 本人は可としたが、家族・恋人・カウンセラーなど他人に関わる記述と、口座・金額は本人だけの判断で出せない。採らない。
- **リポジトリに置き、重いものだけ暗号化する案**: 履歴が git に残り、年のフォルダを足すだけで過去・未来の年を同じ形で扱える。公開してから取り消すことはできないので、迷うものは暗号化に倒す。

## 根拠（要約）

- 暗号化の方式は 0002 で決めた sealbox（RSA-OAEP SHA-256 3072bit で AES-256-GCM の鍵を包む）と同じ。
- セッションの GitHub 経路からは secret を書き込めない（プロキシが拒否する）。secret は本人が入れる任意の作業で、無くても Drive の鍵で動く。

## 影響と実行

- `governance/life-archive.md` を置き場の SoT として書き直した。`governance/repo-structure.md` に `archive/` 層を足した。
- 道具: `tools/lifelog/archive.sh`（publish / open / copy-to-drive）、`.github/workflows/archive.yml`、`tools/sealbox/dispatch.sh`。
- CLAUDE.md の「公開リポジトリとしての注意」に、`archive/` は `archive.sh publish` を通したものだけを置くことを足した。

## 再検討トリガー

- 暗号方式の危殆化、または量子計算機で RSA が現実的に破れるようになったとき（暗号化したファイルは公開されたままなので、鍵の方式を替えて置き直す）。
- `archive/` が大きくなり、clone や Actions の checkout が目に見えて遅くなったとき。
