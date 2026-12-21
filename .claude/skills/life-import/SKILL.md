---
name: life-import
description: 過去の一定期間（年・月）の活動・経験・思考・成果・意思決定を、複数の源（Issue・表・配信の議事録・GitHub・Gmail・Slack・銀行の明細など）から出典つきで抜き出し、統合して、年表・月別・目標と実績・意思決定の変遷・学び・未完了・翌年への引き継ぎにまとめ、`archive/<YYYY>/` に置く。「人生データインポート」「一年を総括」「年の振り返りを残す」「今月の分を足す」「過去の年を復元」などの依頼で使う。
---

# 人生データの取り込みと総括

置き場と決まりは `governance/life-archive.md`、道具は `tools/lifelog/`（`lifelog.mjs` と `archive.sh`）、レコードの形は `tools/lifelog/schema.json`。
このフォルダには抽出の依頼文の型 `brief.md`、分析の依頼文の型 `synth-brief.md`、振り返りのプロンプトを埋める `reflection.py`、成果物を組み立てる `assemble.py`、WhatsApp Web を EC2 で読む `whatsapp_web.py` と字にする `whatsapp_text.py`、ChatGPT の共有リンクの会話を書き起こしにする `chatgpt_share.py` がある。

**向きは過去。** 何をしたかを正しく残すのが目的で、タスク管理ではない。未完了は棚卸しにとどめ、続ける・やめるの推奨や翌年の目標の候補は、本人が求めたときだけ出す（2026-12-07 の本人の方針）。
最初の実施は 2026 年（#139・#141）。数字の目安はそのときの実測。

## 0. 全体の流れ

| 段 | 誰が | 入る | 出る | 次へ進む条件 |
|---|---|---|---|---|
| 1. 着手 | 自分 | 依頼 | エピックの Issue（目的・成果物・現在地・源の表・ヒアリング・本人の作業・決めたこと） | 本人に通知した |
| 2. 源の棚卸し | 自分 | 各サービス | 源 × 期間の表、届かない源の取り方 | 源ごとに「読める／本人の手が要る／要らない」が決まった |
| 3. 抜き出し | 源ごとのエージェント（並列） | `brief.md` を埋めた依頼文 | `<源>.jsonl` `.coverage.md` `.questions.md` | 全部 `validate` エラー 0（自分で回す） |
| 4. 統合 | 判定のエージェント → 自分 | `dupes` の候補 | `resolve.json` → `merged.jsonl` | `merge` が通り、`validate` エラー 0 |
| 5. 下書きと総括 | 道具 → 分析のエージェント 4 本 → 自分 | `merged.jsonl` | `work<YYYY>/review/`（全体版）と `review-public/`（公開版）、振り返りのプロンプト | `cite-check` と `public-check` が 0 件 |
| 6. 置く | 自分 | 作業ディレクトリ | `archive/<YYYY>/`、PR、Drive の写し | マージし、復号の往復が元と一致した |
| 7. ヒアリング | 自分 → 本人 | 各段の `questions` | 本人の答え | 答えを ledger に足して置き直した |
| 8. 振り返りを取り込む | 本人（ChatGPT の音声）→ 自分 | 本人が貼った振り返りのまとめか、会話の共有リンク | `hearing.jsonl` のレコード・`review/reflection-<回>.md`・続きの回のプロンプト | 足して置き直した |
| 9. 移す | 自分 | 本人の答えと、最後の回で決めた翌年の目標 | `decisions/`・`knowledge/`・翌年の年間目標の Issue | 本人が決めたものだけ移した |

作業はすべてセッションのスクラッチパッドで行い、リポジトリには 6 で `archive.sh publish` を通したものだけを入れる。並びは次のとおり。

```
<スクラッチ>/
├── raw/<source>/       源の書き出し（銀行の CSV など。権限 600。リポジトリに入れない）
├── ledger/             源ごとの <source>.jsonl .coverage.md .questions.md と hearing.jsonl
├── merge/              dupes の候補、resolve.json
├── synth/              分析の 4 本の出力（全体版と .public.md）と questions-A〜D.md
├── final/              merged.jsonl、review/（render）、public.jsonl、review-public-render/、adjudication-notes.md
└── work<YYYY>/         archive.sh publish に渡す形（ledger/ review/ review-public/ README.md）
```

## 1. 着手

- エピックの Issue を立てる。本文は「目的 / 最終成果物と置き場 / 現在地（チェックリスト）/ データ源の棚卸し / ヒアリング / 本人にやってもらう作業 / 決めたこと」で作る。以後は**本文を更新して**現在地を保つ。通知は `github-message`。
- 期間の端（例: 12 月の残り）は「いつまでの分で作り、残りをいつ足すか」を最初に決めて「決めたこと」に書く。
- 第 1 回のヒアリングで、置き場と公開の範囲、届かない源をどう取るかを決める（7 章）。

## 2. 源の棚卸し

- **日記のような源を背骨にする。** 背骨が無い月は、ほかの源が厚くても「何を考えていたか」が抜ける。
  2026 年の背骨は次の 3 つだった。
  - 月報・日報・週報の表（1〜5 月）
  - 目標とカウンセリングの Issue（6 月〜）
  - 配信の議事録（通年・391 本）
- 源ごとに「その年の範囲」を先に測る（最初と最後の日付）。0 件は「何もなかった」ではなく「材料が無い」。
- 届かない源の取り方（このリポジトリの環境）:
  - **Gmail・Drive・カレンダー・Slack**: MCP のコネクタ。どのアカウントに繋がっているかを最初に確かめる（仕事用と個人用が混ざる）。
  - **Drive の表**: `tools/gdrive/remote.sh get id=<ID> export=<xlsx の MIME>`。スプレッドシートは text/plain では取れない。
  - **ログインが要るサイト（SNS の DM・銀行・送金サービス）**: EC2 の Chrome（live-streaming の `ec2-chrome`）。
    - **パスワードは打たない。** ログインが残っていなければ、本人が打つ 1 手の直前（EC2 を起こし、遠隔デスクトップにログイン画面を出す）まで用意し、`github-message` で知らせる。スマホでの承認・QR の読み取りが要るときも、その画面を出してから知らせる。
    - **前に出す**: 束ごとに Chrome の窓が別なので、`Page.bringToFront` ではタブが前に出ても窓は前に出ない。`DISPLAY=:20 XAUTHORITY=/home/ubuntu/.Xauthority` で `xdotool search --onlyvisible --class chrome` → 窓の名前を見て `xdotool windowactivate --sync <窓>`。知らせる前に `xdotool getactivewindow getwindowname` で前の窓を確かめる（2026 年は Meta のパスワードの窓が WhatsApp の窓の後ろに隠れたまま知らせ、本人は入れられなかった）。
    - 本人が「入れた」と言ったら、入力欄と `desktop-input idle`（最後の本物の入力が何ミリ秒前か）で確かめてから進む。
    - 待つあいだは 1 分おきに見るだけ。ログインできたかは URL の文字列ではなく、ホスト名とページの中身で見る（SNS のアカウントで入るサービスは、二段階認証の URL に戻り先が入っていて取り違えた）。本人が遠隔デスクトップを触っているあいだは、ほかのタブを前に出さない。
    - 銀行は読むだけ（送金・設定変更・同意をしない）。
    - EC2 の 30 分の自動停止は止めない。**使用中の札は取ったプロセスが必ず返す。** 2026 年は札が残って約 40 分、自動停止が効かなかった。
      裏の `ec2.py hold` は、`run_in_background` を止める道具で止めるか、`ec2.py hold` の pid を全部止める（`ps | grep | head -1` は外側のシェルを拾い、python が札を持ったまま残った）。`ec2.py queue` が「どの列も空いている」と言うのを見てから `ec2.py stop`。
    - **明細・DM の書き出しを `ec2.py get` でそのまま持ち帰らない。** `get` は中身を SSM のコマンドの出力に載せるので、AWS の Run Command の履歴と EC2 の SSM の記録に残る（ログは消さない決まり。ec2-chrome 4）。手元で使い捨ての鍵の組を作り、公開鍵だけを EC2 に置いて、EC2 の上で暗号化してから `get` し、手元で開く（形は下の「EC2 から暗号化して持ち帰る」）。持ち帰ったら EC2 の書き出しを消し、タブを閉じる。2026 年の銀行の明細は暗号化せずに持ち帰ってしまった。
    - 日本の銀行は Chrome を日本語で起こす（`--accept-lang=ja-JP,ja --lang=ja`）。英語だと翻訳の覆いが出て押せなかった。
    - ソニー銀行: 入口は sonybank.jp。円は「通帳」→「普通預金取引履歴」→ CSV。外貨は「残高」→ 外貨預金の詳細 →「外貨入出金履歴CSV一括ダウンロード」（期間を選んでも全期間が入る）。cp932、日付は `YYYY年M月D日`。
    - Wise: 「取引明細とレポート」→「明細を作成する」。全通貨を選んで CSV にすると、通貨ごとの CSV が zip 1 つで落ちる（1 つずつ作ると失敗した。取引 0 の通貨も見出しだけで出る）。期間は 1 年まで。UTF-8（BOM つき）、日付は `DD-MM-YYYY`。カード払いの説明に店と都市が入る。
    - ダウンロードは CDP の `Browser.setDownloadBehavior`（置き場は ubuntu の持ち物）で落とし、`.crdownload` が消えるまで待つ。
    - 銀行の CSV は期間の外の行も入っている。期間で切る。
  - **Instagram の DM**: アカウントセンターの「Export your information」→ Create export → Instagram のプロフィール → Export to device。Customize information は「Clear all」を**残りが無くなるまで先頭から**押し（押すと「Select all」に変わり、番号で回すと飛ぶ）、Messages だけに戻す。期間は Last year、Format は JSON（行を押しても変わらないことがある。右の丸を押して確かめる）、画質は Lower。ここまで AI が選ぶ。Start export でパスワードを聞かれるので、そこで知らせる。
    - できあがるとメールが来て（2026 年は依頼から 1 時間ほど・167 MB）、**4 日のうちに**同じ画面の「Available downloads」から落とす。「Download」を押すと「Download your files」の窓が出る。その中の**幅のある `role=button` の Download を座標で押す**（隠れた `<a>` を押しても落ちない）。
    - 落とす前に**もう一度パスワードを聞かれる**（作るときと落とすときの 2 回）。その窓を前に出してから知らせる（下の「前に出す」）。
  - **WhatsApp**: Web に書き出しは無い。WhatsApp Web を EC2 の Chrome（束 `whatsapp`）で開き、QR を本人のスマホで読み取ってもらい、`whatsapp_web.py` を EC2 の裏で回してトークを 1 件ずつ読む（使い方は頭の説明。持ち帰りは下の暗号化、字にするのは `whatsapp_text.py`）。
    - **Web が持っているのは端末から同期した分だけ。** トークを上へ流して `Use WhatsApp on your phone to see older messages from before <日付>` が出たら、それより前はスマホにしか無い。2026 年は 9/8（Web を繋ぐ 3 か月前）より前が 1 件のトークで切れ、ほかは Web が持つ分を読み切った（54 件・457 通、1 月は 0 通）。範囲の限りは coverage に書く。それより前が要るトークは、本人にスマホの「トークをエクスポート」（メディアなし）を頼むしかない。
    - 一覧は仮想化されていて、流すと行の入れ物が使い回される。**行を番号で持たない。** 題（`span[title]`）で探し、`scrollIntoView` して少し待ってから**探し直し**、一覧の枠の中にあるのを確かめてから `[role=gridcell][tabindex="0"]` を押す。開けたかは `#main header` に題が入ったかで見る（初回は番号で押して 48 件中 39 件が開けなかった）。
    - 未読のあるトークは開かない（開くと相手に既読が付く）。
    - ログに出すのは番号と件数だけ。画面の文字を拾ってログに出すと本文が混ざる（2026 年は「古い分を読む」の案内を探した字にトークの 1 行が入り、SSM の記録に残った）。
  - **本人が添付したファイル**: そのまま `raw/` に置く。
- **元のファイルは Drive の `life-ops/archive/raw/<YYYY>/<source>/` へ**: `remote.sh push <file> folder=<life-ops の ID> path=archive/raw/<YYYY>/<source>`。
  ワークフローの入力（ファイル名・パス）は公開の実行ログに出る。銀行の CSV は名前に口座の番号が入るので、**`tar.gz` にまとめて番号の無い名前で送る。**

### EC2 から暗号化して持ち帰る

```sh
# 手元
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out <スクラッチ>/reply.pem
openssl pkey -in <スクラッチ>/reply.pem -pubout -out <スクラッチ>/reply.pub
ec2.py put <スクラッチ>/reply.pub /home/ubuntu/xfer/reply.pub          # 公開鍵だけ。ログに残ってよい
# EC2（ec2.py run。umask 077 で）
openssl rand -out k 32
tar czf - <書き出し> | openssl enc -aes-256-cbc -pbkdf2 -salt -pass file:k -out data.enc
openssl pkeyutl -encrypt -pubin -inkey reply.pub -pkeyopt rsa_padding_mode:oaep -in k -out k.enc && rm -rf k <書き出し>
# 手元: ec2.py get で k.enc と data.enc を持ち帰って開く
openssl pkeyutl -decrypt -inkey reply.pem -pkeyopt rsa_padding_mode:oaep -in k.enc -out k
openssl enc -d -aes-256-cbc -pbkdf2 -pass file:k -in data.enc | tar xzf - -C raw/<source>/ && rm k k.enc data.enc
```

2026-12-07 に往復を確かめた。開いたら EC2 の `data.enc` `k.enc` を消し、終わったら `reply.pem` を消す。

## 3. 抜き出し（源ごとに 1 エージェント）

- `brief.md` の `<...>` を埋めて、源ごとに 1 本ずつ並列で渡す。大きい源は期間で割る（議事録 391 本は上期・下期の 2 本）。
- 依頼文に必ず入れるもの:
  - 読むだけ（書き込みの道具を呼ばない）
  - 書いてよいのは作業ディレクトリだけ
  - 終える前に `validate` エラー 0
  - 報告は 15 行
  - 金額の源なら「報告にも問いにも金額を書かない」
- 源ごとの読み方（依頼文の「源の読み方」に写す）:
  - Gmail: 全件は読まない。種類ごとに検索する（送信済み・予約と移動・手続き・仕事・カードと振込の通知）。カードの通知は 1 通ずつにせず、月×通貨の件数を secret の metric にする。移動は利用日で書く。
  - 表: シートごとに読むか決める。他人の連絡先・端末の番号のシートは開かない。その年の行が無いシートは数えるだけ。
  - 配信の議事録: 月の目次を全部読み、移動・発表・節目の回だけ本文を開く。文字起こしとチャットは grep だけ。
  - GitHub: 本人の発言は search の `commenter:`・`author:` で絞る。署名のある bot・AI の代筆は本人の発言にしない。履歴は API で取る（clone は浅い）。
  - 仕事のコネクタ: 読み取りの道具だけ。最初の記録の日付を coverage に書く。
  - 居場所の背骨は、旅の表の宿泊の表・カード払いの通貨と都市・配信の題（国境・出国の回）。
  - quote が原文の部分文字列かを機械で確かめてから返させる。
- 戻ってきたら、エージェントの報告の数字を信じず `lifelog.mjs validate` を自分で回す。
- 2026 年の実測: 11 源（ヒアリングと銀行 3 つを含む）。1 源 15〜30 分。
  - 目標・カウンセリングの Issue 454
  - 表 271
  - 配信の議事録 716
  - 配信の運営記録 183
  - アプリ開発 219
  - 仕事 508
  - Gmail 97
  - 銀行の明細 17

## 4. 統合

1. `lifelog.mjs dupes ledger/*.jsonl --min 0.2` で候補を出す。0.3 では言い回しの違う同じ事実を取りこぼす。
2. 判定はエージェントに任せる（候補 1 組ずつ両方の本文を読む）。
   - 候補に出ない「目標 → 実績」「予約 → 実際の滞在」のつながりも探させる。
   - 出力は `resolve.json`（`merge` / `link` / `keep_apart`）と、源どうしの**食い違いの一覧**（`adjudication-notes.md`。本人に聞く材料）。
   - 2026 年の結果: merge 69 群・link 91 本（うち候補の外で見つけたもの 89）・keep_apart 202 組。食い違いは 40 件。
3. `lifelog.mjs merge ledger/*.jsonl --resolve resolve.json --out final/merged.jsonl --year <YYYY>` → `validate`。

決まり:
- 予定と実績は merge しない（link）。
- 違う日の出来事は merge しない。
- 迷ったら keep_apart（束ねすぎは戻せない）。
- 自分の口座どうしの移し替えは両方の明細に出る。支出として二度数えず link でつなぐ（受け取り側の日付が 1 日ずれることがある）。
- お金の日付はメールではなく明細を正にする。カード払いの通貨と都市から引いた国は `ai_inference`。
- 統合後の id（`L<YYYY>-<hash>`）は束ねた源の id から決まるので、源を足しても同じ群なら変わらない。

## 5. 下書きと総括

1. **道具の下書き**: `lifelog.mjs render final/merged.jsonl --year <YYYY> --out final/review`。
2. **分析のエージェントを 4 本並列で回す**（依頼文は `synth-brief.md`。共通の前提＋担当ごと）。どれも**全体版と公開版**を書き、主張ごとにレコードの id を付ける。
   - A: 節目の選定（`milestone` の id 80〜130）と月別の物語・居場所の流れ
   - B: 目標と実績・意思決定の変遷・全方位の評価（ライフホイール 8 領域。点は AI の推測と明記）と KPT
   - C: 学び・知識・価値観・健康と回復・本人に合った続け方
   - D: やり残したことの棚卸し（束ねるだけ。推奨は付けない）と、年末に続いているもの
3. **節目を入れて統合し直す**: A の節目の id を `resolve.json` の `milestone` に入れ、merge と render をやり直す。
4. **公開用のレコードと下書き**:
   ```
   HOLD="$(date -u -d '14 days ago' +%F)..$(date -u -d '14 days' +%F)"
   lifelog.mjs filter final/merged.jsonl --max-sensitivity public --hold-travel "$HOLD" --out final/public.jsonl
   lifelog.mjs render final/public.jsonl --year <YYYY> --out final/review-public-render
   ```
   `--hold-travel` は `archive.sh publish` と同じ期間にする（いまの居場所と直近の行き先を出さない）。
5. **総括を自分で書く**: `work<YYYY>/review/summary.md`（全体版）と `review-public/summary.md`（公開版）。
   - 順番は、ひとことで → 数字で見る（年の量を表で。根拠 id つき）→ 年の物語（四半期ごと）→ 居場所 → 目標と実績 → 全方位の評価と KPT → 判断の変遷 → 学びと続け方 → やり残したことの棚卸し → 年末に続いているもの → 空白。
   - 数字は、本人が確かめ先に挙げた表（配信サイトの月別表・アプリの利用者の統計など）から取り直す。発表された値と違えば両方書く。
   - 確かめ先（2026 年）: 日付は live-streaming の `streams/<YYYY>/<MM>.md`（配信ごとの日本時間の日時と題）。月のタップは `site/content/months.ts` の `taps`（月末配信アーカイブのリアクションの合算）。アプリの月別の利用者は `app/daily_user_stats/` の画面が読む口。足りなければ EC2 の YouTube Studio（読むだけ）。ほかのリポジトリの写しはセッションの枝にいることがあるので、既定の枝を取ってから読む。
   - 4 本の出力から書き、id を残す。
   - 公開版は国の単位まで。健康・お金・家族・内面・仕事の相手は書かない。
6. **振り返りのプロンプトを作る**: 本人が自分で一年を振り返るための、音声チャット用のプロンプト（ひな形は `prompts/annual-reflection.md`）。
   - `synth/reflection-inputs.md` と `.public.md` を書く。見出しは `## 記録の範囲` `## 数字` `## 居場所` `## 目標と実績` `## 大きな判断` `## 私の言葉` `## 考えたいこと` `## AI の見立て` `## 悩みと解決策` `## 目標の形`。`## 考えたいこと` は、本人が誕生日や年末の配信などで「これを考えたい」と言った話を、言った日・場と原文つきで置く（無い年は省く。プロンプトの 10 の段で使う）。配信の字幕は BGM の窓が `[音楽]` に伏せてあるので、節目の話が伏せてあれば伏せる前の字幕を取り直して読む（字幕は私的な材料として扱い、言葉の引用だけを入れる）。総括の表と節から写し、本人の言葉は記録の原文から選ぶ（全体版だけ private のものも可。公開版は public のレコードだけ）。公開版の `## AI の見立て` は「入れていない」と書く。
   - `## 悩みと解決策` は、カウンセリング・相談・日報で本人が言葉にした悩みをテーマに束ね（2026 年は 8 つ）、テーマごとに「悩み（日付と本人の言葉）／出した解決策／記録で見る効き目」を書く。効き目が記録で分からないものは「記録なし」と書く（プロンプトの 8 の段で本人に聞いて埋める）。公開版は仕事の面だけ。
   - `## 目標の形` は、その年の年間目標の Issue の骨組み（人生コンセプト・職業ミッション・一言・柱・判断軸）。最後の回で翌年の目標を同じ形で決める。額は書かない。
   - `python3 .claude/skills/life-import/reflection.py <スクラッチ> <YYYY> <呼び方>` が、月別の物語と `knowledge/health/sustainable-pace.md` の型も入れて `synth/reflection-prompt[.public].md` に埋める。外のサービスに渡す文なので、`[id]` と「金額あり」はここで外れる。金額そのものは材料に書かない。
7. **組み立てる**: `python3 .claude/skills/life-import/assemble.py <スクラッチ> <YYYY>`。
   - 月別は「その月の物語＋全レコード」になる。
   - 全件の一覧は `records/` に入る。
   - 全体版にだけ places・contradictions・questions・knowledge-candidates が入る。振り返りのプロンプトは両方に入る。
8. **確かめる**:
   ```
   lifelog.mjs cite-check work<YYYY>/review/**/*.md --ledger final/merged.jsonl
   lifelog.mjs cite-check work<YYYY>/review-public/**/*.md --ledger final/merged.jsonl --public final/public.jsonl --strip
   lifelog.mjs public-check work<YYYY>/review-public/**/*.md
   ```
   `--strip` は、保留した旅などを指す `[id]` を公開版から外す（本文は残る）。

## 6. 置く

1. `work<YYYY>/` を揃える。
   - `ledger/`: 源ごとの ledger・coverage・questions、`hearing.jsonl`、`final/merged.jsonl`、節目を入れた `resolve.json`。依頼文などは入れない。
   - `README.md`: その年の源の表（何を・範囲・件数）と、公開版と全体版の入口。
2. `tools/lifelog/archive.sh publish work<YYYY> <YYYY>`。形の検査・`public-check`・暗号化・旅の保留をまとめて行う。
3. 差分に Drive の ID・メールアドレス・金額が無いことを grep で確かめる。PR を出し、CI が緑ならマージする（`CLAUDE.md` のとおり）。
4. マージ前に、ブランチのまま復号の往復を確かめる:
   `DISPATCH_REF=<ブランチ> archive.sh open <YYYY> <出力先> 'review/summary.md.sealed'` の結果が元のファイルと `cmp` で一致すること。
5. `archive.sh copy-to-drive <YYYY>`（main で）。全体版の写しを Drive に置く。

## 7. ヒアリング

- **記録から決まらないことだけ聞く。** 日付や数字で記録から引けるものは自分で調べる。抜き出しが終わる前に聞くと、記録で分かることまで聞いてしまう。
- 選択肢と、食い違っている記録を添える。番号と記号で答えられる形にする（例: `R1-1 b / R2 a / R3-1 ①②⑤`）。
- Issue は公開なので、**答えに健康・お金・家族が入るものはチャットで**聞く（Issue には「チャットで別に聞く」とだけ書く）。
- 回数は 3 回まで。
  - **第 1 回**: 置き場と公開の範囲、届かない源。
  - **第 2 回**: 年の骨組み（いつ・どこで・誰と）、いまの意思、足す源、総括の物差し。
  - **第 3 回**（総括を置いてから）: 過去の事実だけ。
    - 源どうしの食い違い・日付の抜け（本人が確かめ先を言えば、そこを自分で見に行く）
    - 記録から理由が分からないこと
    - 学びや続け方の型が実感と合うか
- 未完了の「続ける／やめる」・翌年の目標・期限のある手続きは聞かない。本人は別にタスクを管理している（2026-12-07「タスク管理は別でやってるので」）。
- 本人が答えなかった重い問い（健康・お金・内面）は、重ねて聞かない。
- 答えは、本人の発言として `ledger/hearing.jsonl` に新しいレコードで足す（`epistemic: self_statement`、出典は Issue のコメントかチャット）。元のレコードは直さない。足したら 4 から置き直す。
- チャットの答えは、セッションの記録（`~/.claude/projects/…/<セッション>.jsonl` の user の発言）から原文を取り出して quote にする。手で写さない（音声の書き起こしは誤字も含めて原文）。部分文字列であることを確かめてから足す。
- 本人が確かめ先を挙げたら、調べ直した事実は `ledger/factcheck.jsonl` に足す（`epistemic: fact`、ref はファイルと行、quote はその行）。元は直さず、`resolve.json` の link でつなぐ。
- `github-message` で投げたコメントには、署名（`_Generated by [Claude Code](https://claude.ai/code)_`）が付かない。投稿後にコメントを編集して足す。末尾の `<!-- github-message:... -->` は消さない。

## 8. 振り返りを取り込む

本人が `reflection-prompt.md` で ChatGPT と振り返ったら、最後の「まとめて」の出力か、会話の共有リンクが来る。
- **共有リンクなら、会話を全部読む。** まとめが出ないまま終わることがある（2026 年の第 1 回は 1 時間 45 分・1,279 発話で、まとめは無かった）。
  - `curl -s https://chatgpt.com/backend-api/share/<共有 id> -o <スクラッチ>/share.json` → `python3 .claude/skills/life-import/chatgpt_share.py text share.json transcript.md`（共有ページの HTML には会話が入っていない）。
  - 段ごとにメモを取りながら全部読む。共有リンクと書き起こしはスクラッチだけに置き、リポジトリにも公開の場にも書かない。書き起こしには他人の名前が出るので、記録には役割で書く。
- **本人の言葉**は `hearing.jsonl` に足す。`epistemic: self_statement`、出典は `chat`、日付は振り返った日。気分の点や自己採点は `kind: metric`。
  - ref は「ChatGPT の音声での振り返り（第 <回> 回・…）[n]」（n は書き起こしの番号）、quote は n 番の本人の発話の部分文字列。音声は短い発話に分かれるので、引用は 1 つの発話の中から取り、1 件に出典を何本か付ける。足したら `chatgpt_share.py check transcript.md ledger/hearing.jsonl` で確かめる。
  - ChatGPT が取り違えて本人が言い直したところは、言い直しを正にする。
  - 振り返りをしたこと自体（日時・長さ・扱えた段）は `kind: event`・`epistemic: fact` の 1 件にする。
- **記録の訂正**は、該当するレコードを `link:` で指す新しいレコードにする（元は直さない）。本人の言い方が記録とずれるだけ（「8 月ぐらいから」と記録の 7/27 など）なら訂正にせず、次の回で確かめる。
- **聞き手の見立て**は ChatGPT の解釈なので `ai_inference` にするか、入れない。
- **照らし合わせる**: 記録（`merged.jsonl`）、カウンセリングの Issue（同じ話が前に出ていないか。出ていれば、何が新しいか）、続け方の型（`knowledge/`）。食い違いは「本人の言葉／記録／扱い」の表にする。型と食い違うときは直す案だけ出し、直すかは本人が決める。
- **整理を書く**: `work<YYYY>/review/reflection-<回>.md`（本人の言葉・場で出た気づき・記録との照合・カウンセリングとの重なり・扱えなかった段・見立て）と、公開版（アプリ・配信・AI・旅だけ）。`summary.md` に 1 節足す。
- **扱えなかった段があれば、続きの回のプロンプトを作る**（本人が「あと 1 回で終えたい」と言ったら、続きの回を最後の回にする）: `synth/reflection-followup-<回>[.public].md` に、前回に話したこと（本人の言葉の要約）・今回やる段・拾い損ねた論点・記録と照らして確かめたいことを書き、`reflection.py` を回すと `reflection-prompt-<回>.md` ができる（`assemble.py` が置く）。
  - 最後の回にするときは、冒頭に「今回が最後の回」と書き、13〜16 の段（翌年の目標）まで入れる。全部は 2 時間を超えるので、時間の配分と、時間が足りないときも必ずやる段（8 悩みと解決策・10 考えたいこと・13〜16・まとめ）を書く。続け方の型の直し案、前回に出た翌年の話（聞き手がメモしなかった分）、もう決まっている翌年の予定も、使う段と一緒に書く。
- **最後の回のまとめ**には、振り返りのまとめのあとに「<翌年> 年の目標」が付く。悩みと解決策の答え（いまも悩んでいるか・効いたもの・持っていくもの）は本人の言葉として `hearing.jsonl` に足す。続け方の型の直し案に本人が答えたら、その答えのとおりに `knowledge/health/sustainable-pace.md` を直す。翌年の目標は 9 で Issue にする。
- 足したら 4 から置き直し、総括の全方位の評価に本人の自己採点を並べる。

## 9. 移す

- 確定した決定は `decisions/`（提案中で起案）に、知識は `knowledge/`（`knowledge-candidates.md` から本人が残すと言ったもの）に移す。
- 未完了を Issue にするのは、本人が求めたときだけ。
- **翌年の目標**は、本人が振り返りの最後の回で決めたもの（まとめの「<翌年> 年の目標」）だけを Issue にする。こちらで足したり直したりしない。
  - 年間目標の Issue（題は「<翌年>年 年間目標」）を、その年の年間目標の Issue と同じ形で立てる。額の行は Issue に入れず、暗号化した記録（`hearing.jsonl` の private）にだけ残す。
  - 「最初の月の目標」は月次目標の Issue（題は「<翌年>-01 月次目標」）にし、年間目標の Issue からリンクする。運用のルール（今年の解決策から持っていくもの）は年間目標の Issue に入れる。
  - 前の年の年間目標の Issue には、目標と実績の表（総括の公開版から）をコメントする。閉じるかは本人に聞く（2026 年は「期間が過ぎた目標の Issue は閉じない」と本人が決めた。2026-12-07）。止まったままの月次・週次・日次の Issue も同じ。

## 月ごと・過去の年を足す

- **月を足す**:
  1. `archive.sh open <YYYY> <作業ディレクトリ> 'ledger/*'` で源ごとの ledger を取り出す。取り出したら `ledger/merged.jsonl` を `final/` へ、`ledger/resolve.json` を `merge/` へ移す（統合済みのものが `ledger/*.jsonl` に混ざると、dupes が自分自身と重なり、merge で二重になる）。
  2. その月の分を源ごとに追記する。id は源ごとの連番の続きにする。
  3. 4 から回す。publish し直すと、保留していた旅・移動も期間が過ぎた分から出る。
- **過去の年**: 同じ流れで `archive/<その年>/` を作る。年をまたぐ事実は起きた年の ledger に置き、`link:` で結ぶ。

## つまずき（2026 年の記録）

**道具・経路**
- Drive の中で本人がフォルダを動かすと、パス指定の取り出しが全部止まる → 鍵は名前で探す（`fetch-key.sh`）。ID 指定を使う。
- workflow_dispatch の入力は合計 65,535 字まで → 大きいファイルは `remote.sh push`（分けて送り Drive 側でつなぐ）。返りはログの 1 行で 1MB 弱まで通った。
- AWS の CLI はセッションの環境変数の鍵が優先される → `env -u AWS_ACCESS_KEY_ID -u AWS_SECRET_ACCESS_KEY -u AWS_SESSION_TOKEN AWS_PROFILE=sandbox aws ...`。
- セッションの GitHub 経路は secret を書き込めない。secret は使わない方針（2026-12-07 本人）なので、鍵は Drive から取る（`fetch-key.sh`）。本人に secret を頼まない。

- EC2 の窓を `Page.bringToFront` で前に出したつもりで知らせたら、パスワードの窓は別の窓の後ろだった → `xdotool` で窓を前に出し、前の窓の名前を見てから知らせる（2 の「前に出す」）。
- WhatsApp Web の一覧を番号で押して、大半のトークが開けなかった → 題で探し直して押す（2 の WhatsApp）。

- ChatGPT の音声の聞き手は、特定の出来事から入る・話の途中で割り込む・答えたことを聞き直す・2 つ言った後半を落とす・来年の話へ進む・まとめを出さずに終える、をした（2026 年の第 1 回。本人が途中で 2 回進め方を直させた）→ ひな形の「話し方の決まり」9〜15 と 12 の段に足した。続きの回は「前回までに話したこと」を入れたプロンプトで始める（8）。

**レコードと統合**
- 抜き出しのエージェントは自由なタグを付ける（`milestone` など）→ 道具が使うタグは `@` で始めて予約する（`@timeline`）。
- 節目を統合の前に付けると、束ねた群で消えた → 統合のあとに付ける（源の id でも統合後の id でも指せる）。
- 全部の出来事を並べた年表は 50 万字になった → 節目は選ぶ（5-2・5-3）。
- 源ごとに、本人の言う年数・日付が食い違う（「独立3年目」「フリーランス1年半」）→ 推測で揃えず、両方残して聞く。

**公開版**
- `public-check` が「06-15 2026年」を電話番号と取り違えた → 区切りのそろった並びだけを見るように直した。
- 公開版の物語が、保留した旅のレコードを引いていた → `cite-check --public --strip` で id を外す。

**人との段取り**
- 分析のエージェントにヒアリングの答えを渡し忘れると、答え済みのことを問いに入れてくる → 答えは `hearing.jsonl` にしてから渡す。
- 未完了に「続ける／やめる」の推奨を付け、翌年の目標の候補まで並べたら、本人に「未来より過去を正しく」と返された → 総括は過去に絞る（冒頭の「向きは過去」）。
- 配信で発表された数字と、本人が確かめ先に挙げた表の数字が違った（7 月のタップ 40,285 と 42,885）→ 表を正とし、発表値も残す。
- 「国を出た日」が源で 1 日ずれていた → 配信の時刻（日本時間）を現地時間に直すと移動日と合った。日付は「移動した日・現地時間」で揃える。
