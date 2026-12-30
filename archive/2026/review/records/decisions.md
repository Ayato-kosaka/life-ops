# 2026 意思決定の変遷

> 自動生成の下書き（tools/lifelog render）。覆った決定は「← 前の決定」で辿れる。
> （本人）= 本人の発言・記述、（推測）= AI の推測、印なし = 記録された事実。

### 01-02 ドネをスパチャに替え豚の貯金箱に（本人）

- 問い: 投げ銭の受け口をどうするか
- 決めたこと: スパチャを導入し豚の貯金箱で見せる（ドネも当分残す）
- 選ばなかった案: ドネのみ継続
- 理由: 額の半分をアプリの広告費に回す仕組みにする
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-02_2159_0yjsa9Rd7sY.md` [↗](https://www.youtube.com/watch?v=0yjsa9Rd7sY)

### 01-06 北極星をGoogle Map到達に仮置き（本人）

- 問い: 満足度・成功を何で測るか
- 決めたこと: map_pin_clicked（Google Map 到達率）を北極星に仮置き
- 選ばなかった案: D1リテンション / share_rate
- 理由: アプリの価値は外食シーンで迷わず店が決まり行けること。D1 は診断指標にとどめる
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/626)

### 01-06 検索前離脱25%は失敗扱いしない（本人）

- 問い: 検索前離脱25%をどう扱うか
- 決めたこと: 未発火ユーザーとして指標上切り分け、強制導線は入れない
- 選ばなかった案: 検索を押させる UI に変える / 単純化する
- 理由: 広告流入×即意思決定型アプリで 20〜30% は一般的なレンジで、後段指標を汚すリスクがある
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/629)

### 01-06 アリロ行列のため配信を18時に（本人）

- 問い: アリロ行列をどう配信するか
- 決めたこと: 翌日の配信を日本時間18時に前倒し
- 選ばなかった案: いつもの22時
- 理由: 行列が現地11〜14時
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-06_2200_GYN5JQThlJU.md` [↗](https://www.youtube.com/watch?v=GYN5JQThlJU)

### 01-09 デザイン全面見直しとマップボタン3つ（本人）

- 問い: 検索開始率75%・マップ遷移44%をどう上げるか
- 決めたこと: デザイン全面見直し＋チュートリアル＋マップで開くボタンを3つ
- 理由: シンプルなデザインが安っぽく見えた可能性、開けると気づいていない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-09_2159_5EgHd2UWg0E.md` [↗](https://www.youtube.com/watch?v=5EgHd2UWg0E)

### 01-09 旅行アプリをやめグルメアプリへ（本人）

- 問い: 何のアプリを作るか
- 決めたこと: グルメアプリ（なに食べよ）
- 選ばなかった案: 旅行アプリ
- 理由: 旅行アプリが儲からず、ショートも伸びなかった
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-09_2159_5EgHd2UWg0E.md` [↗](https://www.youtube.com/watch?v=5EgHd2UWg0E)

### 01-10 恋愛相談を解禁（本人）

- 問い: 恋愛相談を受けるか
- 決めたこと: 解禁（練習として募集）
- 選ばなかった案: NGのまま
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-10_2200_Lftpwjpwyg0.md` [↗](https://www.youtube.com/watch?v=Lftpwjpwyg0)

### 01-11 色を青から赤寄りオレンジへ（本人）

- 問い: アプリの色とデザイン
- 決めたこと: 赤寄りのオレンジ・温かみのあるデザイン
- 選ばなかった案: 青のまま
- 理由: 日本のグルメアプリらしい温かみ
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-11_2159_QTl3si98f3g.md` [↗](https://www.youtube.com/watch?v=QTl3si98f3g)

### 01-12 月1回の凸待ち配信にする（本人）

- 出典: `live-streaming:streams/2026/01/2026-01-12_2155_TfvU5jL8unI.md` [↗](https://www.youtube.com/watch?v=TfvU5jL8unI)

### 01-22 協力タスク基盤を事実ログで作る（本人）

- 問い: ユーザー協力データをどう保存するか
- 決めたこと: task_key/target_type/payload/result を持つ汎用の事実ログテーブル
- 選ばなかった案: 企画ごとに対象テーブルを直接更新
- 理由: 結果の使い方は後段の集計に委ね、再現可能な事実ログを先に貯める
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/699)

### 01-23 投げ銭は全部アプリ広告に使う（本人）

- 問い: 投げ銭の使い道
- 決めたこと: 全部アプリの広告費に使う
- 選ばなかった案: 生活費に充てる
- 理由: 生活費に使うと価値観が壊れる／みんなで同じ方向を向ける
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-23_2159_egwcxcu7YYw.md` [↗](https://www.youtube.com/watch?v=egwcxcu7YYw)

### 01-24 料理推薦のExplore枠を暫定無効化（本人）

- 問い: 推薦スレートの Explore 枠をどうするか
- 決めたこと: Explore=0、Variety=3 に暫定変更
- 選ばなかった案: Explore 2 枠のまま
- 理由: macro_genre が安定するまで探索ではなくノイズになりUXを下げる
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/709)

### 01-31 モデレーター・メンバーシップを置かない（本人）

- 問い: モデレーター・メンバーシップを置くか
- 決めたこと: 置かない
- 選ばなかった案: 置く
- 理由: 全員グレーの方が初見さんが入りやすい
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-31_1858_WQbsQTaaoq8.md` [↗](https://www.youtube.com/watch?v=WQbsQTaaoq8)

### 01-31 グルメアプリに変えたのは去年7月（本人）

- 問い: 旅行アプリかグルメアプリか
- 決めたこと: グルメアプリ
- 選ばなかった案: 旅行アプリ
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/01/2026-01-31_1858_WQbsQTaaoq8.md` [↗](https://www.youtube.com/watch?v=WQbsQTaaoq8)

### 02 2月方針：思いつきでシェアと言わない（本人）

- 問い: アプリに人を入れるか、バケツの穴（離脱）を塞ぐか
- 決めたこと: 2月時点ではしっかり考える（未決）
- 選ばなかった案: 人を入れる（集客） / 穴を塞ぐ（定着）
- 理由: 1月に思いつきでシェアを重視して走りすぎたため
- 決めた人: 本人
- 出典: `drive:人生管理/月報#2026-02` `drive:人生管理/月報#2026-02`

### 02 穴は塞いだのでショート動画で人を入れる（本人）

- 問い: アプリに人を入れるか、バケツの穴を塞ぐか
- 決めたこと: 穴は塞いだので、ショート動画で人を入れる
- 選ばなかった案: さらに穴を塞ぐ
- 理由: 料理提案の見直し等で穴は塞いだと判断
- 決めた人: 本人
- ← 前の決定: 2月方針：思いつきでシェアと言わない（2026-02）
- 出典: `drive:人生管理/月報#2026-02`

### 02-01 名前を「あやと団結グルメアプリ」に（本人）

- 問い: チャンネル名
- 決めたこと: あやと団結グルメアプリ
- 選ばなかった案: あやとグルメアプリ
- 理由: 6時間で5万タップの団結の証拠
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/02/2026-02-01_2200_To47u31DKmI.md` [↗](https://www.youtube.com/watch?v=To47u31DKmI)

### 02-05 名前から「団結」を外す（本人）

- 問い: チャンネル名に「団結」を入れるか／視聴者に動画づくりを求めるか
- 決めたこと: 「団結」を外し、要求しない
- 選ばなかった案: あやと団結グルメアプリのまま
- 理由: 視聴者に無理をさせるのは悪い
- 決めた人: 本人
- ← 前の決定: 名前を「あやと団結グルメアプリ」に（2026-02-01）
- 出典: `live-streaming:streams/2026/02/2026-02-05_2200_9w9q3qqMEGI.md` [↗](https://www.youtube.com/watch?v=9w9q3qqMEGI)

### 02-07..2026-02-26 6枚提案の組合せ最適化（重複ペナルティ）（本人）

- 問い: 6枚の料理提案をどう組み合わせるか
- 決めたこと: 単品スコア順を尊重しつつ staple/method の重複に段階的ペナルティをかける逐次最適化
- 選ばなかった案: 完全重複禁止 / 単品スコア順そのまま
- 理由: 完全禁止は探索空間を潰し希少カテゴリが常連化する。同じ問いを繰り返すと相談相手として馬鹿に見える
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/732) [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/732#issuecomment-3873167198)

### 02-07 狙う人を「いつもの店へ行く層」に（本人）

- 問い: ターゲットと優先課題
- 決めたこと: 何も考えずにいつもの店へ行く層／初見の1回目の満足を最優先
- 理由: 視聴者の率直な意見
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/02/2026-02-07_2200_L1YzClufXdY.md` [↗](https://www.youtube.com/watch?v=L1YzClufXdY) `live-streaming:streams/2026/02.md`

### 02-10 6枚の組み合わせ規則を決定（本人）

- 問い: 6枚の料理案の組み合わせ規則
- 決めたこと: メイン食材と調理法を被らせない（1〜2回は許す）
- 選ばなかった案: 炭水化物で分ける / 重さで分ける
- 理由: 口当たりが同じものが並ぶと嫌
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/02/2026-02-10_2200_XH2NXlKlQLo.md` [↗](https://www.youtube.com/watch?v=XH2NXlKlQLo)

### 03-01 3月はショート動画に専念（本人）

- 問い: 3月の時間の使い方
- 決めたこと: ショート動画に専念（アプリ開発はほぼ止める）
- 選ばなかった案: アプリ開発を続ける
- 理由: 2月で開発が一通り終わり、集客が課題
- 決めた人: 本人
- 出典: `drive:人生管理/月報#2026-03` `live-streaming:streams/2026/03/2026-03-01_2200_Q7It0Xsv0so.md` [↗](https://www.youtube.com/watch?v=Q7It0Xsv0so)

### 03-01 ショート動画は令和ノート型で作る（本人）

- 問い: ショート動画の型をどうするか
- 決めたこと: 令和ノート型（怒りのセリフが機能説明になる盗撮風10秒）
- 選ばなかった案: 店決めで立ち尽くす様子・6料理5店舗の構造を見せる
- 理由: 情報量が多すぎて10秒で成立せず、エンタメとして弱かった
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/766)

### 03-13..2026-03-19 令和ノート型を真似、夫婦喧嘩に集中投資（本人）

- 問い: どのショート動画シリーズに力を入れるか
- 決めたこと: 夫婦喧嘩シリーズに集中投資（令和ノートの型をトレース）
- 選ばなかった案: ディズニー風兄弟シリーズ / AI赤ちゃんシリーズ
- 理由: 10万バズが2回出ていた
- 決めた人: 本人
- 出典: `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)` `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)`

### 03-13..2026-03-19 ディズニー風兄弟シリーズは一旦保留（本人）

- 問い: ディズニー風兄弟シリーズを続けるか
- 決めたこと: 一旦保留
- 選ばなかった案: 続ける
- 理由: バズ実績なし・参考事例も見つからない
- 決めた人: 本人
- 出典: `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)` `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)`

### 03-13..2026-03-19 AI赤ちゃんは大幅改修前提で後回し（本人）

- 問い: AI赤ちゃんシリーズをどうするか
- 決めたこと: 大幅改修前提で後回し
- 選ばなかった案: 今のまま続ける
- 理由: コンセプトは良いが現状ではバズらない
- 決めた人: 本人
- 出典: `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)` `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)` `drive:人生管理/週報#Week179(2026-03-13..2026-03-19)`

### 03-17 夫婦喧嘩に特化して上げまくる（本人）

- 問い: どのシリーズを量産するか
- 決めたこと: 夫婦喧嘩に特化
- 選ばなかった案: AI赤ちゃん / ディズニー風兄弟
- 理由: 夫婦喧嘩が再生数で回っている
- 決めた人: 本人
- 出典: `drive:人生管理/日報#2026-03-17` `drive:人生管理/日報#2026-03-17` `drive:人生管理/日報#2026-03-17`

### 03-19 喧嘩ショートの結論は「アプリを使え」（本人）

- 問い: 喧嘩ショートでアプリをどう扱うか
- 決めたこと: 怒る対象は人、結論は「アプリを使え」
- 選ばなかった案: アプリに怒る（例: グルメ番組中に使うな）
- 理由: アプリの良さが伝わらない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/03/2026-03-19_2159_RnVDTL-Rydc.md` [↗](https://www.youtube.com/watch?v=RnVDTL-Rydc)

### 03-28 新しいアプリはもう作らない（本人）

- 問い: 新しいアプリを作るか
- 決めたこと: 作らない（なに食べよに集中）
- 理由: 旅行アプリは収益の上限が低い
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/03/2026-03-28_1900_fSYAepSlDLI.md` [↗](https://www.youtube.com/watch?v=fSYAepSlDLI)

### 04-02 視聴者同士の会話は挨拶含め全部NG（本人）

- 問い: 視聴者同士の会話を許すか
- 決めたこと: 挨拶も含めて全部NG
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/04/2026-04-02_2201_qDZgufMBneg.md` [↗](https://www.youtube.com/watch?v=qDZgufMBneg)

### 04-04 ショートを若者向け4パターンで試す（本人）

- 問い: ショートのターゲット
- 決めたこと: 若者向け4パターンを並行テスト
- 選ばなかった案: 夫婦喧嘩シリーズ（40〜50代）を続ける
- 理由: 視聴層がインストールしない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/04/2026-04-04_2200_D3ZTKDXcuD8.md` [↗](https://www.youtube.com/watch?v=D3ZTKDXcuD8)

### 04-06 配信のアンケートをやめる（本人）

- 問い: 配信中のアンケート
- 決めたこと: やめる
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/04/2026-04-06_2159_XxbBjIRAAjg.md` [↗](https://www.youtube.com/watch?v=XxbBjIRAAjg)

### 04-27 イランには一切入らない（本人）

- 問い: イラン国内に入るか
- 決めたこと: 入らない（国境の手前まで）
- 選ばなかった案: テヘランまで行く
- 理由: 通信遮断・退避勧告・視聴者の心配
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/04/2026-04-27_2200_nwhLr4AuS1M.md` [↗](https://www.youtube.com/watch?v=nwhLr4AuS1M)

### 05-01 ヒッチハイクは最初に使い最後は歩く（本人）

- 問い: 徒歩企画でのヒッチハイクの使い方
- 決めたこと: 最初に使い、最後は歩いて着く
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/05/2026-05-01_1301_fH13PheJneU.md` [↗](https://www.youtube.com/watch?v=fH13PheJneU)

### 05-08..2026-05-14 アプリと海外生活は無理に繋げない（本人）

- 問い: アプリと海外配信の「軸が分かれて分かりにくい」をどう扱うか
- 決めたこと: 無理に繋げず「同じ人間がやっている」を魅力にする
- 選ばなかった案: アプリと海外生活に意味づけして繋げる
- 理由: 実際に繋がっていないため
- 決めた人: 本人
- 出典: `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)` `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)` `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)`

### 05-08..2026-05-14 ファネル：配信＝入口・開発物語＝仲間化（本人）

- 問い: 配信とアプリの関係（ファネル）をどう設計するか
- 決めたこと: 海外配信＝入口、開発の物語＝コミュニティ化、アプリ＝成果物
- 決めた人: 本人
- 出典: `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)` `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)`

### 05-08..2026-05-14 YouTubeとアプリDL誘導は別動線（本人）

- 問い: アプリのDL誘導をどこで行うか
- 決めたこと: YouTube配信とは別動線（日本語TikTok・Xなど）
- 選ばなかった案: YouTube配信から誘導する
- 理由: YouTube はブランド・仲間作りの場
- 決めた人: 本人
- 出典: `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)` `drive:人生管理/週報#Week187(2026-05-08..2026-05-14)`

### 05-21 協力者との連絡をLINEからGitHubへ（本人）

- 問い: 協力者とのやり取りをどこでするか
- 決めたこと: GitHub Issue（全体の部屋 #786 と議題ごとのサブ Issue）
- 選ばなかった案: LINE のまま
- 理由: 議題ごとに話が整理できる
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/788)

### 05-25 帰国の迷い→帰る意味は薄い（本人）

- 問い: 営業のために日本へ帰るか
- 決めたこと: 当面帰らない（友達が店を回る営業作戦）
- 選ばなかった案: 帰国して自分で営業
- 理由: 友達が店へ行けば自分が帰る意味は薄い
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/05/2026-05-25_2158__Azl32caALw.md` [↗](https://www.youtube.com/watch?v=_Azl32caALw)

### 05-27 料理提案からサラダを消す（本人）

- 問い: 料理提案にサラダを残すか
- 決めたこと: 消す
- 選ばなかった案: 残す / 順位を下げる
- 理由: 選択率1%ほど
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/05/2026-05-27_2158_PPV__MJmo8A.md` [↗](https://www.youtube.com/watch?v=PPV__MJmo8A)

### 05-31 投げ銭は集客と運営に、使途は全開示（本人）

- 問い: 投げ銭の使い道
- 決めたこと: 集客・運営・企画の機材や旅費にも使い、使途は全部開示
- 選ばなかった案: 全部アプリ広告に使う
- 決めた人: 本人
- ← 前の決定: 投げ銭は全部アプリ広告に使う（2026-01-23）
- 出典: `live-streaming:streams/2026/05/2026-05-31_1859_zLIQ9yySAas.md` [↗](https://www.youtube.com/watch?v=zLIQ9yySAas)

### 06 6月を「伸ばす月」から緊急コスト対応へ（本人）

- 問い: 6月はMAU成長と課金対策のどちらを優先するか
- 決めたこと: コスト構造の緊急対応を優先
- 選ばなかった案: 予定通りショート流入→MAU成長
- 理由: MAUを伸ばすほど従量課金が増える構造だったため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/2#issuecomment-4817082973)

### 06-02 料理配信を3本立てに分ける（本人）

- 問い: 料理配信の形
- 決めたこと: レシピ・買い物・クッキングの3本立て
- 選ばなかった案: 1本で全部
- 理由: 初見に分かりにくい
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-02_2159_A-gx1RqF0Cg.md` [↗](https://www.youtube.com/watch?v=A-gx1RqF0Cg)

### 06-04 収益化の目安を10万人に引き上げ（本人）

- 問い: 収益化に要るユーザー数
- 決めたこと: 10万人規模まで集める
- 選ばなかった案: 月1万5,000人で収益化
- 理由: 分散して広告価値にならない
- 決めた人: 本人
- ← 前の決定: 今月MAU 1万5,000（2026-05）
- 出典: `live-streaming:streams/2026/06/2026-06-04_2159_8bg_apiMyrI.md` [↗](https://www.youtube.com/watch?v=8bg_apiMyrI)

### 06-06..2026-06-08 Google取り込みを止めて費用を上限管理（本人）

- 問い: Google Places 費用の暴走をどう止めるか
- 決めたこと: bulk-import の抑止＋日次クォータ（Text Search 45/日・Photo 210/日）＋0件時は Google マップへ退避
- 選ばなかった案: 写真枚数を減らす / 課金を受け入れる
- 理由: 収益化前でユーザー増に比例して課金が増え継続不能になる
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/821) [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/841)

### 06-06 メンバーシップもモデレーターも付けない（本人）

- 問い: メンバーシップ・モデレーターを入れるか
- 決めたこと: どちらも付けない
- 選ばなかった案: メンバーシップを作る / モデレーターを置く
- 理由: 価値の返し方が分からない・初見が入りづらくなる
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-06_2159_j9le-e_raKA.md` [↗](https://www.youtube.com/watch?v=j9le-e_raKA) `live-streaming:streams/2026/06.md`

### 06-07 まず機能を削いで運営費を下げる（本人）

- 問い: 運営費の急増にどう対処するか
- 決めたこと: まず機能を削いで課金を止める
- 選ばなかった案: 借金 / クラウドファンディング / ベンチャーキャピタル / アプリ終了
- 理由: アプリを終わらせたくない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-07_2132_CivhSffnPXE.md` [↗](https://www.youtube.com/watch?v=CivhSffnPXE)

### 06-08 「5店舗を提案」の売りを諦める（本人）

- 問い: 全地域で店を5件提案し続けるか
- 決めたこと: 密集地域だけ自前で出し、まばらな地域は地図アプリへ
- 選ばなかった案: 全地域で従量課金の検索を続ける
- 理由: 運営費が続かない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-08_2200_wxaQlQHchYQ.md` [↗](https://www.youtube.com/watch?v=wxaQlQHchYQ)

### 06-08 ショート作りを再開する（本人）

- 問い: 止めたショートを再開するか
- 決めたこと: 再開する
- 理由: 危機を免れた
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-08_2200_wxaQlQHchYQ.md` [↗](https://www.youtube.com/watch?v=wxaQlQHchYQ)

### 06-11 エンジニアは雇用しない（本人）

- 問い: 外部エンジニアを入れるか
- 決めたこと: 雇用しない
- 選ばなかった案: 申し出た開発者に任せる
- 理由: 記載なし
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/811)

### 06-12 料理企画を「日本食を海外で作る」に（本人）

- 問い: 料理企画のテーマ
- 決めたこと: 日本食を海外で作る
- 選ばなかった案: 各国料理を作る
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-12_2201_7msFTwtmLrE.md` [↗](https://www.youtube.com/watch?v=7msFTwtmLrE)

### 06-15 生活費の出どころの優先順位（本人）

- 問い: 生活費をどこから得るか
- 決めたこと: 1.なに食べよの飲食店課金 2.投げ銭・配信 3.フリーランス（保険）
- 理由: アプリMAUを最優先にするため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/1)

### 06-15 フリーランスは週2〜3日・MAU停滞で比率上げ（本人）

- 問い: フリーランス案件にどれだけ時間を割くか
- 決めたこと: 週2〜3日程度、MAU停滞時に比率を上げる
- 理由: アプリのMAUを最優先にするため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/1) [↗](https://github.com/Ayato-kosaka/life-ops/issues/1)

### 06-15 2026年の判断軸（4つの問い）（本人）

- 問い: 迷ったときに何を優先して判断するか
- 決めたこと: MAU→人生コンセプト→5年持続性→周囲の幸福 の順
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/1) [↗](https://github.com/Ayato-kosaka/life-ops/issues/1)

### 06-22 グループ投票は合意形成させない設計（本人）

- 問い: グループでの店決めをどう作るか
- 決めたこと: 個々人の好みを高速入力させ結果だけ提示する一発投票
- 選ばなかった案: みんなで話し合って決める場
- 理由: ホストの決定疲労を発生させない
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/856)

### 06-23 料理提案を全面見直し・投票機能を先に実装（本人）

- 問い: 次に何を作るか（料理提案精度改善・料理履歴分析・投票機能の3案）
- 決めたこと: 料理提案は全面見直し、投票機能は即実装
- 選ばなかった案: 選んだ料理履歴の分析機能
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/15)

### 06-26 低優先タスクは週次コメントで追跡（本人）

- 問い: 日次に入らない低優先タスクをどう追跡するか
- 決めたこと: 週次目標コメントの「低優先・保留」で管理し週報で判断
- 理由: 日次の焦点を守りつつタスクの消失を防ぐ
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/4#issuecomment-4808616198)

### 06-29 毎日17時配信・アプリが主役はアプリ作り配信だけ（本人）

- 問い: 配信でアプリの話をどこまで扱うか
- 決めたこと: アプリ作り配信だけアプリが主役、他は企画そのものを楽しむ
- 理由: 雑談・料理・歩き配信はそれぞれの企画を楽しむため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/23)

### 06-29 週次目標は5項目で整理する（本人）

- 問い: 週次目標の書き方
- 決めたこと: 5項目で整理し、細部は日次で扱う
- 理由: 日次の振り返りで判断に使えるようにするため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/23)

### 06-29 気温・季節は選択肢にせず内部で持つ（本人）

- 問い: 季節・気温を検索条件にするか
- 決めたこと: 選択肢にせず内部で持つ
- 選ばなかった案: 検索条件として出す
- 理由: 記載なし
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/852)

### 06-30 タップタップ配信は6月で終わりの見込み（本人）

- 問い: タップタップ配信を続けるか
- 決めたこと: 6月で終わりの見込み
- 選ばなかった案: 集計できれば続ける
- 理由: 仕様変更で集計できない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/06/2026-06-30_2200_otPMZDtsjTI.md` [↗](https://www.youtube.com/watch?v=otPMZDtsjTI)

### 07 AIコーディングの上位プランを契約（本人）

- 問い: AIコーディングをどこまで使うか
- 決めたこと: 上位プランを契約し複数セッションを並列運用
- 理由: 実装速度と処理量を上げるため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/62)

### 07-05 料理配信の大食い要素をやめる（本人）

- 問い: 料理配信に大食い要素を入れ続けるか
- 決めたこと: 大食い要素をやめる
- 選ばなかった案: 続ける
- 理由: 反省会での振り返り（詳細は源）
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/07/2026-07-05_2159_fk6rtyQMGY0.md` [↗](https://www.youtube.com/watch?v=fk6rtyQMGY0)

### 07-11 7月の最優先はショート動画（本人）

- 問い: 7月はアプリの精度改善とショート動画のどちらを優先するか
- 決めたこと: ショート動画を最優先（依頼が来たら精度改善を止める）
- 選ばなかった案: 料理提案の精度改善を続ける
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/23#issuecomment-4944169451)

### 07-11 日次目標作成時は前回の実験結果を具体的に聞く（本人）

- 問い: 日次目標の対話でアシスタントが何を確認するか
- 決めたこと: 決めた回復実験ごとの結果を具体的に質問する
- 選ばなかった案: 一般的な体調の質問
- 理由: 前回の内容を薄めないため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/23#issuecomment-4944169451)

### 07-11 「今月の1曲」を毎月のコーナーに（本人）

- 問い: 新コーナーを続けるか
- 決めたこと: 毎月のコーナーにする
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/07/2026-07-11_2157_Pnbi01M0t0I.md` [↗](https://www.youtube.com/watch?v=Pnbi01M0t0I)

### 07-16 外歩き配信日は仕事をしない休息日（本人）

- 問い: 週の休息日をどう確保するか
- 決めたこと: 土日どちらかの外歩き配信日を仕事しない休息日にする
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/23#issuecomment-4989977980)

### 07-16 ストア審査提出を前倒しで最優先に（本人）

- 問い: 審査提出をいつ行うか
- 決めたこと: 予定を前倒しして7/16に提出
- 選ばなかった案: 週末(7/19)に提出
- 理由: 開発が順調でアプリ作り配信の準備として先に審査に出したかった
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/43) [↗](https://github.com/Ayato-kosaka/life-ops/issues/46)

### 07-19 「喧嘩動画」を量産し説明して入れる（本人）

- 問い: どんなショートで集客するか
- 決めたこと: アプリ画面を見せて説明する喧嘩動画を量産
- 選ばなかった案: 経歴紹介型のバズ狙い
- 理由: 説明の少ないショートは低評価を招く
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/07/2026-07-19_1901_8FwBXXD97Ik.md` [↗](https://www.youtube.com/watch?v=8FwBXXD97Ik)

### 07-22 POSアプリの配信構成：GHA＋Capgo OTA（本人）

- 問い: Mac無しでNext.js+CapacitorアプリのビルドとOTAをどう回すか
- 決めたこと: GitHub Actions + Android Live Reload + TestFlight + Capgo OTA
- 選ばなかった案: AWS EC2 Mac / Codemagic / EAS / Xcode Cloud / Bitrise / CircleCI / Ionic Appflow / Capawesome Cloud / 自前OTA
- 理由: Macを常設せず、EC2 Macの最低24時間課金を避けつつ、費用・学習コスト・運用負荷のバランスが最もよい
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/44#issuecomment-5052137226) [↗](https://github.com/Ayato-kosaka/life-ops/issues/44#issuecomment-5052137226)

### 07-26 投げ銭目標を「北欧を回る」に変更（本人）

- 問い: 次の投げ銭目標
- 決めたこと: 北欧を回る旅費
- 理由: スウェーデンの友人に会いに行くため
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/07/2026-07-26_1000_d8UwWnFhjwY.md` [↗](https://www.youtube.com/watch?v=d8UwWnFhjwY)

### 07-27 地図ローダー修正 PR を見送り（本人）

- 問い: 地図ローダー修正の PR を入れるか
- 決めたこと: 今回は見送り
- 選ばなかった案: マージ
- 理由: バグの温床すぎる
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/pull/972#issuecomment-5094578639)

### 07-28 涼しいと知りカズベキ行きを決めた（本人）

- 問い: 夏の滞在先をどうするか
- 決めたこと: カズベキへ移動
- 選ばなかった案: トビリシ継続 / スウェーデン
- 理由: カズベキが涼しいと知ったため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/59#issuecomment-5163204867)

### 07-29 カズベギへ2週間ほど「引っ越す」（本人）

- 問い: 夏の暑さをどう避けるか
- 決めたこと: 山の上のカズベギへ2週間ほど移る
- 選ばなかった案: トビリシに残る
- 理由: トビリシの猛暑
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/07/2026-07-29_2159_ri3_F6zhtDA.md` [↗](https://www.youtube.com/watch?v=ri3_F6zhtDA) `live-streaming:streams/2026/07/2026-07-29_2159_ri3_F6zhtDA.md`

### 07-30 AIは余白で扱う・朝に優先順位を固定してから接続（本人）

- 問い: AIコーディングとどう付き合うか
- 決めたこと: AIは余白で扱い、朝に優先順位を固定してからAIを見る。許容可能な手戻りは受け入れる
- 選ばなかった案: 常時監督で手戻りを防ぐ / AIを信用して全部任せる
- 理由: 常時監督のコストが手戻りより高く、生活・配信・判断力を毀損していたため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/62) [↗](https://github.com/Ayato-kosaka/life-ops/issues/60#issuecomment-5135688296)

### 08-05 雑談と企画で終了条件を分ける配信ルール（本人）

- 問い: コメントが少ない時に配信をどう扱うか
- 決めたこと: 雑談は事前の終了条件で切り上げ、企画はゴールまで進める
- 選ばなかった案: 反応が薄ければ途中終了 / 常に盛り上げ続ける
- 理由: 途中終了後の自己嫌悪とモヤモヤを減らすため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/66#issuecomment-5191462090) [↗](https://github.com/Ayato-kosaka/life-ops/issues/66#issuecomment-5191462090)

### 08-05 ホームラン動画は協力者、量産枠はチェックリスト（本人）

- 問い: ショート動画の品質を協力者の稼働に依存せずどう上げるか
- 決めたこと: ホームラン動画は協力者が完成まで、量産枠は最低品質チェックリストで本人と視聴者チームが回す
- 選ばなかった案: 全部協力者が作る / 協力者に毎回細かく添削してもらう / 本数だけ増やす
- 理由: 協力者の稼働時間がボトルネックで、本人は品質差を言語化できているため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/66#issuecomment-5191462090) [↗](https://github.com/Ayato-kosaka/life-ops/issues/68) [↗](https://github.com/Ayato-kosaka/life-ops/issues/66#issuecomment-5191462090)

### 08-05 料理するときは配信をつける（本人）

- 問い: 料理を配信外でするか
- 決めたこと: 料理するときは配信をつける
- 選ばなかった案: 配信外で作る
- 理由: 一人で作ったカレーが失敗し、みんなで作る良さに気づいた
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/08/2026-08-05_2201_1QyrfgL0Tek.md` [↗](https://www.youtube.com/watch?v=1QyrfgL0Tek)

### 08-08 海外地点だけのエラーはスキップ（本人）

- 問い: 海外地点で起きるエラーを障害として扱うか
- 決めたこと: 海外だけならスキップ、日本でも起きていれば障害
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1214#issuecomment-5225810137)

### 08-09 移動と回復ルーティンをセットで設計する（本人）

- 問い: 今後の生活・拠点をどう設計するか
- 決めたこと: 季節・状況で移動しつつ、回復ルーティンを移動先に持っていく
- 選ばなかった案: 特定の土地にこだわる
- 理由: カズベキで移動の効果と、散歩不足による回復不足の両方を経験したため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/1#issuecomment-5233511938) [↗](https://github.com/Ayato-kosaka/life-ops/issues/1#issuecomment-5233511938)

### 08-10 画像付きで現行を超える品質が刷新の条件（本人）

- 問い: お店マスターの外部データ移行をどう進めるか
- 決めたこと: 画像付きで現行運用を超える品質が見つかることを刷新の条件にする
- 選ばなかった案: 画像なしでも段階的に移行する
- 理由: 画像はお店提案の品質上ほぼ必須で、現行の運用でもアプリ自体は成立しているため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/73)

### 08-13 PR チェックをマージ必須にしない

- 問い: PR のチェックを required にするか
- 決めたこと: しない（赤でもマージできる）
- 選ばなかった案: required にする
- 理由: マージをブロックしたくない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/docs/decisions/20260813-ci-gate-and-worker-permissions.md#L8)

### 08-13 AI ワーカーにワークフロー書き込み権限を渡さない

- 問い: Claude ワーカーに workflows: write を付けるか
- 決めたこと: 付けない
- 選ばなかった案: 付ける
- 理由: 頻度が低く回避策が安い・CI の信頼性を支える・prompt injection の到達点を広げない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/docs/decisions/20260813-ci-gate-and-worker-permissions.md#L1)

### 08-15 料理画像の集め方を2案に絞る（本人）

- 問い: お店の料理画像をどう集めるか
- 決めたこと: ブログのクロール案とSNSリール埋め込み案を調べてPoC
- 選ばなかった案: Googleマップの写真（請求あり）
- 理由: 著作権と費用
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/08/2026-08-15_1901_GU_Yuc2Vn5s.md` [↗](https://www.youtube.com/watch?v=GU_Yuc2Vn5s)

### 08-16 移動・旅行の判断基準3条件（本人）

- 問い: 旅行・拠点変更をどう判断するか
- 決めたこと: runway・なに食べよ継続・刺激/回復の3条件
- 選ばなかった案: 自由だから移動する / アプリのために移動を切り捨てる
- 理由: 環境変更は創作の質に関係するが、お金の不安を無視しないため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/78) [↗](https://github.com/Ayato-kosaka/life-ops/issues/78)

### 08-16 週次目標の冒頭に上位判断軸を置く（本人）

- 問い: 週次目標で何を判断軸にするか
- 決めたこと: 人生のピラミッドに基づく4つの上位判断軸
- 選ばなかった案: タスク一覧のみ
- 理由: 店舗DB・画像など局所課題に視野が狭くなっていたため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/78) [↗](https://github.com/Ayato-kosaka/life-ops/issues/78)

### 08-18 ニュース速報風ショートを断念（本人）

- 問い: ニュース速報系ショートを続けるか
- 決めたこと: 断念
- 選ばなかった案: 続ける
- 理由: 何本か上げてポテンシャル不足を感じた
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1115#issuecomment-5335115099)

### 08-22 暫定：Georgia LLCを今すぐ作りVZP取得（本人）

- 問い: 今どこでどんな法人を作るか
- 決めたこと: Georgia LLC + VZP（暫定・第一候補）
- 選ばなかった案: Georgia LLC（VZPを当てにしない） / Estonia OÜ（VZPが弱い場合の最有力） / UAE Free Zone（今の規模にはやり過ぎ）
- 理由: 今ジョージアにいて安く早く作れ、Meta等の法人要件を早く満たせ、VZP対象ITは低税率、2年保有EXIT免税の可能性があるため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/84) [↗](https://github.com/Ayato-kosaka/life-ops/issues/84)

### 08-22 売上を一社に集約し帳簿は部門別に分ける（本人）

- 問い: フリーランス・YouTube・アプリを一社にまとめるか
- 決めたこと: 一社に集約し帳簿は部門別
- 選ばなかった案: 会社を複数作る
- 理由: 管理を一本化したい。なに食べよを売却・分離するときに切り出せる状態を保つため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/84) [↗](https://github.com/Ayato-kosaka/life-ops/issues/84)

### 08-24 ジョージア法人化はStripe制約でほぼ見送り（本人）

- 問い: ジョージアで法人化するか
- 決めたこと: 法人化しない方向（ほぼ結論）
- 選ばなかった案: Georgia LLCを作る
- 理由: Stripe契約上の制約
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/86)

### 08-25 Claude Code を自律開発チームとして扱う

- 問い: 本人と Claude Code の役割をどう分けるか
- 決めたこと: 仕様策定と受け入れは本人、実装・検証は Claude が自律
- 理由: 逐次確認が本人の時間を奪っていた
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L7) [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1587)

### 08-26 ペルソナ案：比較に疲れた20代社会人（本人）

- 問い: コアペルソナを誰にするか
- 決めたこと: 外食が週2〜4回あり、アプリの行き来や比較に疲れている20〜28歳の社会人
- 選ばなかった案: 「何を食べたいか決まっていない人」（従来）
- 理由: SNS で店や料理を見つけてから店を探す実際の行動をペルソナに入れるため
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5424693253)

### 08-27 Instagram投稿は代替不可の必須要素（本人）

- 問い: どのデータを必須とするか
- 決めたこと: Instagram投稿は必須、店詳細は欠損を許容しうる
- 選ばなかった案: 全データを同じ優先度で揃える
- 理由: Instagram投稿は料理・店内・食べる体験を直感的に想像させコア価値に直結するため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/89)

### 08-27 2回目に開く理由は初回の成功体験（本人）

- 問い: 2回目にアプリを開く理由をどこに置くか
- 決めたこと: 初回の「すぐ決まった」成功体験
- 選ばなかった案: 使うほどパーソナライズされる
- 理由: 1回目から成立する反復価値が必要なため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/89)

### 08-27 特典・クーポンは最小限の補助輪（本人）

- 問い: 特典/クーポン機能をどう使うか
- 決めたこと: 最小限・補助的
- 選ばなかった案: 特典を主軸にする
- 理由: 特典で継続したのかコア体験で継続したのか分からなくなるため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/89)

### 08-27 手段ごとにリスク予算を決めて選ぶ（本人）

- 問い: グレーなデータ取得手段をどう判断するか
- 決めたこと: 観点表でリスク予算を決める
- 選ばなかった案: 怖そうだから全部やめる / 禁止と明記されていないから全部やる
- 理由: Instagram投稿はコア価値に直結し、他の詳細データと同じ優先度では扱わないため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/89)

### 08-27 全画面表示はクロップではない（本人）

- 問い: リールの全画面表示をどう見せるか
- 決めたこと: クロップも引き延ばしもしない
- 選ばなかった案: セルを埋めるクロップ / 引き延ばし
- 理由: 以前に引き延ばしは除外と決めていた
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1641#issuecomment-5432693989)

### 08-27 YouTube・TikTok も再生とキャプション必須（本人）

- 問い: 取り込み対象の SNS をどこまで同等に扱うか
- 決めたこと: YouTube・TikTok もキャプション取得とアプリ内再生を必須
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1641)

### 08-28 当面は法人を作らず日本の個人事業主を継続（本人）

- 問い: 今どこでどんな法人を作るか
- 決めたこと: 当面は作らない（日本の個人事業主を継続）
- 選ばなかった案: Georgia LLC + VZP（VZPは国内で開発したソフトに限定され出国後は維持不能） / Georgia LLC（Stripe・Google Play販売者登録が国として非対応、不在オーナーの口座凍結事例） / Estonia OÜ（税は最適だが日本の買い手が海外法人を買いにくく、日本に納税する方針と両立しない） / UAE法人／米国LLC（維持費過大、米国LLCはIP保有主体にならず遺産税リスク） / 日本の合同会社（種類株・SOが出せずVC対象外）
- 理由: 現在赤字で法人固定費は純損失、事業価値がほぼゼロで個人から法人への移転がまだ無税、居住地の見通しが未確定、の3条件が揃い待機コストがゼロのため
- 決めた人: 本人
- ← 前の決定: 暫定：Georgia LLCを今すぐ作りVZP取得（2026-08-22）
- 出典: `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L10` `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L45` `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L30`

### 08-28 法人化は日本の株式会社でマネタイズ直前に（本人）

- 問い: 法人化するならどの器でいつ
- 決めたこと: 日本の株式会社、マネタイズ開始の直前
- 選ばなかった案: 日本の合同会社 / 外国法人
- 理由: 買い手の9割を占める日本の事業会社が普通に買える。法人設立地は後から変えられず設立時点が唯一の分岐点
- 決めた人: 本人
- 出典: `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L12` `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L37`

### 08-28 EXITの年の居住地はジョージアか香港（本人）

- 問い: EXITの年にどこの居住者になるか
- 決めたこと: ジョージアまたは香港
- 選ばなかった案: UAE（条約13条3項で日本が課税） / シンガポール（条約13条4項(b)で日本が課税） / 米国・エストニア（現地で課税） / 日本に帰国（許容範囲）
- 理由: 日本0%×現地0%の唯一の組合せ。ジョージアは生活費が安く滞在実績もある
- 決めた人: 本人
- ← 前の決定: EXIT前にドバイへ移住し個人税0で売却（2026-08-22）
- 出典: `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L14` `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L35`

### 08-28 外部サービス要件で法人化を前倒ししない（本人）

- 問い: Meta API のために法人を急ぐか
- 決めたこと: 急がない
- 選ばなかった案: Meta要件のため今すぐ法人を作る
- 理由: Metaは法人を要求していない。PPCAは法人化しても通りやすくならない
- 決めた人: 本人
- 出典: `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L15` `repo:Ayato-kosaka/life-ops:decisions/0001-legal-entity-and-exit-design.md#L39`

### 08-28 国外源泉の可能性があっても日本で申告継続（本人）

- 問い: 国外で稼いだ所得を日本で申告し続けるか
- 決めたこと: 日本で申告を継続
- 選ばなかった案: 国外源泉として日本で申告しない
- 理由: 「どこかに納税する」という方針
- 決めた人: 本人
- 出典: `repo:Ayato-kosaka/life-ops:knowledge/legal/tax-position.md#L54` `repo:Ayato-kosaka/life-ops:knowledge/legal/tax-position.md#L55`

### 08-28 新規店の情報はユーザーの1タップ確認で自社化（本人）

- 問い: POI から作る新規店の情報をどう自社データにするか
- 決めたこと: 店名・座標・住所・国コードを 1 タップ確認して DB に保存し、書き換えを検知する
- 理由: Google への依存を減らし自社データにするため
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1671#issuecomment-5457105318)

### 08-29 クラッシュ収集は Crashlytics に

- 問い: クラッシュレポートに何を使うか
- 決めたこと: Firebase Crashlytics
- 選ばなかった案: Sentry
- 理由: このリポジトリで他に使っていない業者を増やさない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1641)

### 08-30 runtimeVersion は 1.14 のまま

- 問い: 新ビルドで version / runtimeVersion を上げるか
- 決めたこと: 1.14 のまま上げない
- 選ばなかった案: version を上げて runtimeVersion を分ける
- 理由: WebView が無いビルドでも落ちない設計（導線の帯へ縮退）になっている
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1641)

### 08-31 オープンデータに無い店の情報は保留

- 問い: オープンデータに無い店の住所・電話・サイトをどう埋めるか
- 決めたこと: 本人が決めるまで置く
- 選ばなかった案: 4 案（中身は源を参照）
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L69)

### 08-31 グリッドもシートでなくフィードで開く

- 問い: グリッドの記録を何で開くか
- 決めたこと: フィード（1 ページ）で開く
- 選ばなかった案: ボトムシート（従来の決定）
- 理由: 写真の無い記録も 1 ページになる土台ができ、入口ごとの例外をなくせる
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1761)

### 09-01 9月前半はショート動画を止めUX優先（本人）

- 問い: 9月にショート動画を続けるか
- 決めたこと: 一旦止め、コアUXが固まったら再開
- 選ばなかった案: ショートで流入を増やし続ける
- 理由: UXが磨き上がる前に流入だけ増やしても継続利用につながらないため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/93)

### 09-01 v1.14 の App Store 提出をいったん見送り

- 問い: v1.14 を App Store に今回提出するか
- 決めたこと: 今回見送り
- 選ばなかった案: zh-CN の本文を繁体字に流用して提出
- 理由: 繁体字ロケールの What's New が必須で空欄だった
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1295#issuecomment-5490923307)

### 09-02 Google 依存は代替を作ってから外す

- 問い: Google レビューの取得経路を今止めるか
- 決めたこと: 代替ができるまで外さない（現状維持）
- 選ばなかった案: 取得を止めて「レビューなし」と表示する
- 理由: 代替が無い状態での撤去はしない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/843#issuecomment-5511740824) [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L68)

### 09-02 新規店の Google 写真保存は今すぐやめる（本人）

- 問い: Google 写真の保存経路を代替完成前に止めるか
- 決めたこと: POI 経路と新規店の分は今すぐ止める
- 選ばなかった案: 代替ができるまで残す
- 理由: 画像が無い店は既にあり、画像は投稿のサムネイルで埋める仕様に変えた
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1780#issuecomment-5511736593)

### 09-02 google_place_id は NOT NULL のまま

- 問い: 店の Google ID を NULL 許容にするか
- 決めたこと: しない。NOT NULL のまま外部 ID として扱う
- 選ばなかった案: NULL 許容にする
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L72)

### 09-02 料理検索は付けない方針（本人）

- 問い: なに食べよに料理検索を付けるか
- 決めたこと: 付けない（検討は続ける）
- 選ばなかった案: 課金で付ける
- 理由: 迷った時に開くアプリという位置づけ
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-02_2201_DVCbM_kZpaA.md` [↗](https://www.youtube.com/watch?v=DVCbM_kZpaA) `live-streaming:streams/2026/09/2026-09-02_2201_DVCbM_kZpaA.md`

### 09-03 仕様に関係ない PR は AI がマージ（本人）

- 問い: AI が自分の判断で main にマージしてよい範囲
- 決めたこと: 仕様と関係ないもの（計測・CI など）
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/843) [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/843)

### 09-03 コアペルソナを「店決めを任される人」に

- 問い: コアペルソナを誰にするか
- 決めたこと: 友人・恋人との店決めを任される20代の社会人
- 選ばなかった案: 外食が週2〜4回あり比較に疲れている20〜28歳の社会人
- 理由: 痛みが一番強い瞬間は店決めを任されるとき。実測の最大シーンは一人だがシーン別の再訪率に差が無い
- 決めた人: オーナー
- ← 前の決定: ペルソナ案：比較に疲れた20代社会人（2026-08-26）
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/docs/product/README.md#L27) [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5521564029)

### 09-03 コア価値は「速く、納得、迷わない」

- 問い: Google 等が「気分→1軒」を出したときの差別化
- 決めたこと: 固定選択肢→料理→店の順序と、ビジュアル＋口コミ・価格帯で比較せず納得させる設計
- 選ばなかった案: 気分の自由入力
- 理由: 自由入力はユーザーを迷わせる
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/docs/product/README.md#L15)

### 09-03 最小のくさび＝選んだ料理の店が必ず出る

- 問い: 最優先で埋める穴は何か
- 決めたこと: 選んだ料理の店が必ず近くに出ること
- 理由: 料理を選んだ人の 47% に店を出せていない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/docs/product/README.md#L65)

### 09-03 一括取り込みの写真保存は現状維持

- 問い: 一括取り込みの写真保存をやめるか
- 決めたこと: 現状維持
- 選ばなかった案: やめる
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L71)

### 09-03 Google を外す期限は今は決めない

- 問い: Google 依存を 0 にする期限・条件を決めるか
- 決めたこと: 今は決めない（期限を置かない）
- 選ばなかった案: 期限や条件を決める（4 案）
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L70)

### 09-04 既存の Google 由来画像は削除しない（本人）

- 問い: 既存の Google 由来画像を消すか
- 決めたこと: 消さない（保持）
- 選ばなかった案: 削除する
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1780#issuecomment-5539954613)

### 09-04 月額上限の設定を完了条件から外す

- 問い: 月額上限の設定を完了条件に残すか
- 決めたこと: 外す
- 選ばなかった案: 残す
- 理由: GCP コンソール側の操作で、AI からは設定も確認もできない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L73)

### 09-04 確認 UI はダイアログでなくページ（本人）

- 問い: 新規店の確認 UI の形
- 決めたこと: ページで、座標・住所・国コードも確認する
- 選ばなかった案: 店名だけの確認ダイアログ
- 理由: 8/28 の決定は店名・座標・住所・国コードの 4 つだった
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1671#issuecomment-5542260351)

### 09-04 合格線は主要都市5店・地方3店

- 問い: SNS 調達の合格ライン
- 決めたこと: 市区町村×134カテゴリで主要都市 5 店／地方 3 店
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1812)

### 09-04 不具合は水平展開して一括で直す（本人）

- 問い: 1 か所直したら他も見るか
- 決めたこと: 同じ形のものを全部探して一括で直す
- 理由: こういう不具合系は水平展開が大事
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L205)

### 09-05 緑は「食べた」の色に入れ替え（本人）

- 問い: 食べたい／食べたのテーマカラー
- 決めたこと: 緑を「食べた」に
- 選ばなかった案: 緑を「食べたい」に（10 巡目）
- 理由: 緑は完了の含意を持つ
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1834#issuecomment-5555323424)

### 09-05 北欧ヒッチは8日・予備日なし（本人）

- 問い: 北欧ヒッチの日程とアウシュビッツ
- 決めたこと: 8日・予備日なし、アウシュビッツはやめて休息日
- 選ばなかった案: アウシュビッツに行く
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-05_1902_lf2lSHbFeVg.md` [↗](https://www.youtube.com/watch?v=lf2lSHbFeVg) `live-streaming:streams/2026/09/2026-09-06_2200_q30MlzefQ8c.md`

### 09-06 あやと島カードはその日の投げ銭の人が貰う（本人）

- 問い: あやと島カードを誰がどう手に入れるか
- 決めたこと: その日に投げ銭した人が自動でもらい、マイページに集まる
- 選ばなかった案: 自分のキャラを1体だけ入れて持ち帰る
- 理由: コレクションとして集まっていくイメージだから
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/173#issuecomment-5561036489)

### 09-06 Text Search の日次枠は上げない

- 問い: Text Search の日次クォータを上げるか
- 決めたこと: 上げない
- 選ばなかった案: 枠を上げる
- 理由: 課金になる。構造的な脱却で対応する
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/843)

### 09-09 陸路はすべてヒッチハイク（配信企画）（本人）

- 問い: 陸路の移動手段
- 決めたこと: すべてヒッチハイク（リガ→タリンのみバスの保険）
- 選ばなかった案: バス・電車 / 飛行機
- 理由: 配信企画のため必須
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/91) [↗](https://github.com/Ayato-kosaka/life-ops/issues/91)

### 09-09 アウシュビッツ・クラクフ・トゥルクを見送り（本人）

- 問い: 周遊にどこを含めるか
- 決めたこと: アウシュビッツ・クラクフ・トゥルクを含めない
- 選ばなかった案: アウシュビッツ見学 / クラクフ経由 / トゥルク経由のフェリー
- 理由: 時間枠・日程圧縮・費用
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/91) [↗](https://github.com/Ayato-kosaka/life-ops/issues/95)

### 09-09 一文「比べる前に、今日の店が決まる」

- 問い: 何のアプリかを一文で
- 決めたこと: 比べる前に、今日の店が決まるアプリ
- 理由: 比較させないという違いと順序を一語で言える
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5601330822)

### 09-09 狙う財布は飲食店の集客費

- 問い: 誰の財布で稼ぐか
- 決めたこと: 飲食店がインフルエンサーへのショート動画依頼に払っている集客費
- 選ばなかった案: 外食の食事代 / 露出課金（グルメサイトの広告）
- 理由: アプリは食事代を取らない。店が買うものの実態と一致し、成果で払えるのは来店を計測できる側だけ
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5601330822)

### 09-09 店の原資を投稿者に配るオークション型

- 問い: 収益と成果の単位をどうするか
- 決めたこと: オークション型の投稿者分配（70% 投稿者・30% 自社）、表示順は金で買えない
- 選ばなかった案: 露出課金
- 理由: インフルエンサーマーケの仲介をプラットフォーム化する位置づけ
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/docs/product/README.md#L52)

### 09-09 分配対象の投稿に PR 表示を自動付与

- 問い: ステマ規制への対応
- 決めたこと: 分配対象の投稿にプラットフォームが自動で PR 表示
- 理由: 景品表示法のステマ規制に沿い、信頼を売りにする
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5601330822)

### 09-09 ユーザー→店→投稿者の順で回す

- 問い: 三者のどこから回すか
- 決めたこと: ユーザー → 店（1 エリア） → 投稿者
- 理由: 今あるのはユーザーと決定の計測。報酬を自己資金で埋めない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5601330822)

### 09-09 店に見せる成果はアプリ内の数字だけ

- 問い: 店に見せる数字の範囲
- 決めたこと: アプリ内で測れるものだけ
- 選ばなかった案: TikTok 等の外部での再生数も含める
- 理由: 外で起きる来店は証明できず、証明できない数字を売ると既存のインフルエンサーマーケと同じ土俵になる
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-5601330822)

### 09-09 店情報の修正はユーザー報告として受ける

- 問い: 「この店の情報が違う」をどう受けてどう捌くか
- 決めたこと: 編集を報告として扱い、DB の報告テーブルに置く
- 理由: ユーザーの修正は Google マップへの異議申し立てと同じ
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1827#issuecomment-5601337826)

### 09-09 見えている課題は全部直す（本人）

- 問い: 見つかった欠陥を直すか
- 決めたこと: 見えている課題は全部直す
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1841#issuecomment-5610118768)

### 09-11 大型企画は年3回（本人）

- 問い: 旅の大型企画の頻度
- 決めたこと: 年3回
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-11_1940_kyzCpe5Znyk.md` [↗](https://www.youtube.com/watch?v=kyzCpe5Znyk)

### 09-18 2025年7月の配信13本は非公開のまま（本人）

- 問い: 非公開の配信13本を公開に戻すか
- 決めたこと: 非公開のまま
- 選ばなかった案: 公開に戻す
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/339#issuecomment-5726547688)

### 09-19 仕様が分からなければチケットでヒアリング（本人）

- 問い: 仕様が曖昧なときの確認方法
- 決めたこと: GitHub issue で聞き、回答待ちの間は他の作業を進める
- 選ばなかった案: チャットで聞く / 解釈で埋める
- 理由: システム管理会社とオーナーユーザーという関係で、仕様はユーザーのもの
- 決めた人: 本人
- 出典: `repo:live-streaming/CLAUDE.md#L30`

### 09-20 AIの名乗りを「あやと島案内鳥」に決定

- 問い: 視聴者向けのAIの名前
- 決めたこと: あやと島案内鳥
- 選ばなかった案: Claude
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/island-standards.md#L564`

### 09-21..2026-09-22 豚の貯金箱の正はBigQuery、総額は動かさない（本人）

- 問い: 豚の貯金箱の記録の正をどこに置くか
- 決めたこと: BigQuery に残るものは BigQuery を正にし、総額は変えない
- 選ばなかった案: GAS / アラートボックス
- 理由: GAS は漏れ、BigQuery はコメントが消えうるので、どちらも完全ではない
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/292#issuecomment-5762359765) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/292#issuecomment-5773053644)

### 09-23 本人の判断が要るもの以外は AI がマージ

- 問い: AI が main へマージしてよい範囲
- 決めたこと: 本人の判断が要るもの以外すべて
- 選ばなかった案: 仕様に関係ないものだけ
- 理由: 本人をボトルネックにしないため
- 決めた人: オーナー
- ← 前の決定: 仕様に関係ない PR は AI がマージ（2026-09-03）
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L86)

### 09-23 レビュー本文は今の所必要（本人）

- 問い: レビュー本文を自前化の完了条件から落とすか
- 決めたこと: 落とさない。打開策は AI が探す
- 選ばなかった案: 完了条件から落とす
- 理由: 今の所必要
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1264#issuecomment-5796129124)

### 09-23 報告は1件ずつ Issue で受ける（本人）

- 問い: ユーザー報告の起票単位
- 決めたこと: 報告・通報 1 件ごとに Issue
- 選ばなかった案: 日次で 1 本にまとめる / 日次で 2 本に分ける
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1933#issuecomment-5798496122)

### 09-23 スカンセンは月末配信で行く（本人）

- 問い: スカンセンにいつ行くか
- 決めたこと: 月末配信で行く
- 選ばなかった案: その日に入る
- 理由: 閉園1時間前
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-23_2148_dWAQsv5jKzY.md` [↗](https://www.youtube.com/watch?v=dWAQsv5jKzY)

### 09-24 本番 DB への適用はまだ出さない（本人）

- 問い: migration を本番へ当てるか
- 決めたこと: まだ出さない
- 選ばなかった案: 本番へ適用
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/2013#issuecomment-5816499305)

### 09-26 月の集計期間は月末配信の区切り

- 問い: 月の集計期間
- 決めたこと: 前の月末配信の日〜今回の月末配信の前日
- 選ばなかった案: 暦月
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0016-month-is-review-period.md#L1`

### 09-26 視聴者に見せる額は豚の貯金箱と同じ式（本人）

- 問い: 視聴者に見せる投げ銭の額をどう出すか
- 決めたこと: 豚の貯金箱と同じ式の貢献額で出す
- 選ばなかった案: 実額で出す
- 理由: ランキングの仕様は豚の貯金箱と同じであるべきだから
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/island-misses.md#L12421` `repo:live-streaming/docs/island-money.md`

### 09-29 ティラナに2週間、ルーティンを戻す（本人）

- 問い: アルバニアでどう過ごすか
- 決めたこと: ティラナに2週間とどまりルーティンを戻す
- 選ばなかった案: すぐ別の国へ
- 理由: 結構好きかもと感じた
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-29_2157_-XSFRIeEpSw.md` [↗](https://www.youtube.com/watch?v=-XSFRIeEpSw)

### 09-29 1年通った人のキャラは進化（本人）

- 問い: 常連のキャラをどう扱うか
- 決めたこと: 1年通ったら進化
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-29_2157_-XSFRIeEpSw.md` [↗](https://www.youtube.com/watch?v=-XSFRIeEpSw)

### 09-30 汚いホステルに残る（本人）

- 問い: 3泊後に別のホステルへ移るか
- 決めたこと: 移らない
- 選ばなかった案: 下見したホステルへ引っ越す
- 理由: 同年代の友達ができた
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/09/2026-09-30_2157_cpOZCgtD4GI.md` [↗](https://www.youtube.com/watch?v=cpOZCgtD4GI)

### 10-03 遅延の原因追及をやめ再発検知へ

- 問い: 09-21 の遅延の引き金を追い続けるか
- 決めたこと: 追わない。再発時に分かる仕組みを作る
- 選ばなかった案: 原因追及を続ける
- 理由: Supabase 側のログは保持期間切れで、今見ても分からない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/blob/main/CLAUDE.md#L74)

### 10-04 PCを受け取れる国へ移るルートに変更（本人）

- 問い: 次の移動先
- 決めたこと: 北マケドニア経由でブルガリアへ（PC受け取りのため）
- 選ばなかった案: モンテネグロ→ボスニア→クロアチア（10/3案）
- 理由: 日本のAmazonがアルバニアに届かない
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/10/2026-10-04_2200_da7K3qD5NmI.md` [↗](https://www.youtube.com/watch?v=da7K3qD5NmI)

### 10-08 LINEスタンプの住人は25人（本人）

- 問い: LINEスタンプの住人枠
- 決めたこと: 25人
- 選ばなかった案: 30人
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/701#issuecomment-6069459074)

### 10-08 「あやとグッズ」ページを作る

- 問い: グッズの見せ方
- 決めたこと: /goods に無料グッズと外部ショップ（LINE・SUZURI）をまとめる
- 決めた人: 本人
- 出典: `repo:live-streaming/site/content/goods.ts#L4` `repo:live-streaming/site/content/goods.ts#L38`

### 10-08 グッズ会議: LINEスタンプとカレンダー（本人）

- 問い: 新しいグッズに何を作るか
- 決めたこと: LINEスタンプと2027年カレンダー（SUZURIの追加も検討）
- 選ばなかった案: コップ / マグネット / アクスタ
- 理由: 視聴者の要望
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/10/2026-10-08_2200_0BqO781Gq2Q.md` [↗](https://www.youtube.com/watch?v=0BqO781Gq2Q) `live-streaming:streams/2026/10/2026-10-08_2200_0BqO781Gq2Q.md`

### 10-09 SUZURIはAPIをActions化（C案）（本人）

- 問い: SUZURIのグッズ操作の方法
- 決めたこと: API呼び出しのGitHub Actions（C案）を主に、EC2のChrome操作スキルは補助
- 選ばなかった案: EC2のChromeだけで操作
- 理由: 速い・安い
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/732#issuecomment-6090934299)

### 10-12..2026-10-13 LINEスタンプのセリフを本人が選定（本人）

- 問い: LINEスタンプのセリフ構成
- 決めたこと: あやと16＋住人24＝40個。個性のあるセリフを優先
- 選ばなかった案: 日常度の式で選ぶ
- 理由: その人らしさがないと意味がない
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/716#issuecomment-6091641902) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/716#issuecomment-6132860972)

### 10-12 カレンダーの一言は絵画のサイン風に（本人）

- 出典: `repo:live-streaming/docs/goods-calendar.md#L14`

### 10-12 アーカイブ43本の収益化を戻し曲だけ消す（本人）

- 問い: 申し立てのあるアーカイブをどう直すか
- 決めたこと: 「曲を消去する」で声を残す
- 選ばなかった案: ミュート
- 理由: 声を残したいから
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/757#issuecomment-6115430623)

### 10-12 AIがEC2から本人のChatGPTを使う（本人）

- 問い: ChatGPT をどのアカウントでどう使うか
- 決めたこと: 本人のアカウント・専用プロジェクト・絵はステッカーのみ
- 選ばなかった案: Google で自動ログイン / 島専用アカウント / 一時チャット / SUZURI でも売る
- 理由: 視聴者の描いた絵を売らないため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/780#issuecomment-6132548131) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/780#issuecomment-6133514641)

### 10-12..2026-10-13 カレンダーの月の絵を「あの時の思い出」に（本人）

- 問い: カレンダーの各月の絵を何にするか
- 決めたこと: その月の旅の思い出
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/786#issuecomment-6134695366) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/786#issuecomment-6144397248) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/786#issuecomment-6150461977)

### 10-13 授賞式のタップ数はStudioの反応数で数える（本人）

- 問い: 月末の授賞式をだれに見せ、タップをどう数えるか
- 決めたこと: 島で公開し、Studio のリアクション数で数える
- 理由: 配信で見せた内容は公開されているから
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/809#issuecomment-6145454285)

### 10-16 旅配信用ジンバルはHohem iSteady XE（本人）

- 問い: 街歩き配信用ジンバルをどれにするか
- 決めたこと: Hohem iSteady XE
- 選ばなかった案: DJI Osmo Mobile 7（XEより重い） / DJI Osmo Mobile 8（約350g超） / Hohem iSteady Q（1軸補正） / Hohem iSteady M6（約551gと重い）
- 理由: 軽さ・小ささを最優先し、歩行時の揺れを抑える3軸補正が要るため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/101) [↗](https://github.com/Ayato-kosaka/life-ops/issues/101)

### 10-18 外貨の投げ銭は為替で円にして半分に（本人）

- 問い: 外貨の投げ銭をどう円にするか
- 決めたこと: 無料の為替レートで円にし、スパチャと同じく2で割る
- 選ばなかった案: YouTube の為替を読む / 過去の傾向から決める
- 理由: 月末ランキングで漏れないようにするため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/951#issuecomment-6255754782) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/951#issuecomment-6255914516)

### 10-19 規模は店舗数でなく単価で伸ばす

- 問い: 事業規模をどう伸ばすか
- 決めたこと: 単価（エリア内の相場）で伸ばし、エリアを増やす
- 選ばなかった案: 店舗数で伸ばす
- 理由: 単価を上げるレバーがモデルの中にある
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-6280048762)

### 10-19 供給は店舗提案へのリール埋め込み

- 問い: 「店が必ず出る」を何で埋めるか
- 決めたこと: 店舗提案に Instagram リールを埋め込む
- 理由: 店の雰囲気と食体験を動画で見せられる
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-6280048762)

### 10-19 想起の打ち手は未定、通知を後付けしない

- 問い: 想起をどう設計するか
- 決めたこと: 未定。コア体験と波及を先にする
- 選ばなかった案: 通知 / クーポン
- 理由: 後付けの通知・クーポンはしない
- 決めた人: オーナー
- 出典: [↗](https://github.com/Ayato-kosaka/nanitabeyo/issues/1406#issuecomment-6280048762)

### 10-23 投げ銭アラートに季節テーマを入れる（本人）

- 問い: 季節テーマをどう進めるか
- 決めたこと: まずハロウィンを作って完成度を見る
- 選ばなかった案: 先に次の季節まで決める
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1022#issuecomment-6372361339)

### 10-23 Claude Codeのクラウド環境に認証情報を渡さない（本人）

- 問い: Drive認証情報をどこに置くか
- 決めたこと: GitHub Secretsだけに置き、セッションはActionsを起動する
- 選ばなかった案: クラウドセッションの環境変数にも置く
- 理由: 認証情報の置き場所を1か所に絞るため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/103#issuecomment-6367469648) `repo:Ayato-kosaka/life-ops:decisions/0002-google-drive-auth-and-business-data.md#L26`

### 10-23 Drive連携は個人OAuth、業務データはDriveへ（本人）

- 問い: Google Drive連携の認証方式と業務データの置き場
- 決めたこと: 個人OAuthリフレッシュトークン／業務データはDrive
- 選ばなかった案: サービスアカウント＋フォルダ共有（保存容量がない） / Workload Identity Federation（同じ容量の制約） / ClaudeのDriveコネクタ（接続先が仕事用アカウント） / スコープdrive.file（既存フォルダを扱えない） / リポジトリに暗号化して置く（公開リポジトリのため不可）
- 理由: 個人のMy Driveに本人として読み書きでき、Actions・ローカル・セッションで同じ方式を使えるため
- 決めた人: 本人
- 出典: `repo:Ayato-kosaka/life-ops:decisions/0002-google-drive-auth-and-business-data.md#L10` `repo:Ayato-kosaka/life-ops:decisions/0002-google-drive-auth-and-business-data.md#L14`

### 10-23 コミット履歴に残った請求情報は現状のまま（本人）

- 問い: コミット履歴に残った請求情報を消すか
- 決めたこと: 現状のまま
- 選ばなかった案: GitHubサポートに削除依頼する
- 理由: 理由はIssueに記載なし
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/102#issuecomment-6370637797)

### 10-23 投げ銭キャラに月ごとのテーマ（本人）

- 問い: 投げ銭演出をどう新鮮に保つか
- 決めたこと: 月ごとのテーマを付ける
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/10/2026-10-23_1859_vZ2O8pabk1g.md` [↗](https://www.youtube.com/watch?v=vZ2O8pabk1g)

### 10-25 バルカン6都市、インドは1月中旬（本人）

- 問い: バルカンの回り方とインド入りの時期
- 決めたこと: バルカン6都市、インドは1月中旬
- 選ばなかった案: インド12月初旬
- 理由: 友人の到着が1月20日ごろ
- 決めた人: 本人
- ← 前の決定: アルバニアのあと3ヶ月こもり、12月にインド（2026-09-17）
- 出典: `live-streaming:streams/2026/10/2026-10-25_2201_KNgGbR0zdIc.md` [↗](https://www.youtube.com/watch?v=KNgGbR0zdIc) `live-streaming:streams/2026/10/2026-10-25_2201_KNgGbR0zdIc.md`

### 10-26 常設PCの方針（発送前にOS作業・鍵束なし）（本人）

- 問い: 常設PCをどう構成するか
- 決めたこと: 発送前にOS作業、仮想デスクトップ1つ、鍵束なし、EC2置き換えは段階的
- 選ばなかった案: 画面の前のGNOMEと併用 / EC2 Chromeを即置き換え
- 理由: 発送後は遠隔で入れ直せず、無人で再起動しても止まらないようにするため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/110) [↗](https://github.com/Ayato-kosaka/life-ops/issues/110)

### 11-01 野良猫企画を立ち上げ（本人）

- 問い: ショート・配信の新企画
- 決めたこと: 海外の野良猫にえさをあげる企画
- 理由: 動物の動画は強いと言われ、野良猫の動画のいいねが一番多かった
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/11/2026-11-01_2200_EKTCLeoiQMA.md` [↗](https://www.youtube.com/watch?v=EKTCLeoiQMA) `live-streaming:streams/2026/11/2026-11-01_2200_EKTCLeoiQMA.md`

### 11-02 11月の貯金箱は旅とピポの猫一家（本人）

- 問い: 11月の貯金箱の絵
- 決めたこと: D案
- 選ばなかった案: A / C / 建築
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1078#issuecomment-6567891654) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1078#issuecomment-6576470351)

### 11-03 TikTokに不利な札は入れない（本人）

- 問い: ショートに YouTube ライブの札を入れるか
- 決めたこと: TikTok で不利ならやめる
- 選ばなかった案: 入れる
- 理由: TikTok のおすすめに乗ることを優先
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1097#issuecomment-6613397878)

### 11-05 トークン半減・重い処理はGitHub Actionsへ（本人）

- 問い: AI運用コストをどう下げるか
- 決めたこと: 重い処理（書き出し・録画・検査・デプロイ待ち）をGitHub Actionsに寄せ、AIは表だけ読む
- 理由: Actions は無料。トークン消費を半分に
- 決めた人: 本人
- 出典: `repo:live-streaming/CLAUDE.md#L63` `repo:live-streaming/docs/island-standards.md#L586`

### 11-11 ログイン作業はAIが直前まで・EC2は30分停止（本人）

- 問い: EC2のChromeでの認証の分担
- 決めたこと: AIが直前まで進め、本人が要る1手だけ通知で依頼。EC2は30分で自動停止
- 理由: 手間と課金の両方を抑える
- 決めた人: 本人
- 出典: `repo:live-streaming/CLAUDE.md#L43`

### 11-11 ショートは初見に届く数で測り21時30分のまま（本人）

- 問い: ショートの当たりの物差し・尺・時刻
- 決めたこと: 初見に届く数・60秒弱まで・21時30分
- 選ばなかった案: 登録者の増え / 40秒以下 / 別の時刻と比べる
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1173#issuecomment-6801317331) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1173)

### 11-11 PCはインドで友人から受け取る（本人）

- 問い: 返送されたPCをどう受け取るか
- 決めたこと: 1月にインドで日本の友人に持ってきてもらう
- 選ばなかった案: 返品して海外で買い直す / 中古扱いで再送する（トラウマなのでやめる） / 日本に帰る
- 理由: 確実だから
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/11/2026-11-11_2159_9S3zuyByWgo.md` [↗](https://www.youtube.com/watch?v=9S3zuyByWgo) `live-streaming:streams/2026/11/2026-11-11_2159_9S3zuyByWgo.md`

### 11-13 街のガイドの写真と仕組みを決める（本人）

- 問い: 街のガイドの写真と配信への導線
- 決めたこと: カード写真・AI生成・既存写真、導線はブログの業界標準
- 理由: あやと島を知ってもらうため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1197#issuecomment-6861380000)

### 11-13 PCは2027年1月にインドで友人から手渡し（本人）

- 問い: 受け取れなかったPCをどうするか
- 決めたこと: 2027年1月にインドで友人に持参してもらう
- 選ばなかった案: 日本で中古売却 / 使用済みとして再EMS / ブルガリアへ送り直し / 現地で別PCを買い直し / Acerへ返品
- 理由: 返品は拒否、再郵送は受取資格と申告額の問題が残り、売却は差損が大きく、日本語キーボードを諦めたくない
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/131) [↗](https://github.com/Ayato-kosaka/life-ops/issues/131#issuecomment-6846354073)

### 11-16..2026-11-18 ガイドの地区名は誰でも分かる呼び名に（本人）

- 問い: ガイドの地区の呼び方
- 決めたこと: 誰が聞いても分かる一般的な名前
- 選ばなかった案: 地元の呼び名
- 理由: 初めての人に伝わるように
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1228#issuecomment-6932793248) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1228#issuecomment-6893632130)

### 11-18 島の入口を9つに決める（ADR 0005）

- 問い: あやと島の入口（トップレベル）
- 決めたこと: 9つ（あやとのこと・配信・伝説の企画・歩いた国・アプリ・作った料理・住んでる人・あやとグッズ・やってほしいこと）
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0005-routes-by-kind.md#L9` `repo:live-streaming/docs/adr/0005-routes-by-kind.md#L10`

### 11-18 居場所は滞在の表1つで持つ（ADR 0003）

- 問い: 国を移ったときの更新方法
- 決めたこと: 本人はClaudeに伝えるだけ。AIが滞在の表1か所を直す
- 理由: 5か所の手書きが食い違っていた
- 決めた人: 本人（運用）／AI（設計）
- 出典: `repo:live-streaming/docs/adr/0003-stays-single-source.md#L14`

### 11-18 SEOは業界標準を調べて徹底的に（本人）

- 問い: 街のガイドの検索流入をどう作るか
- 決めたこと: 業界標準と競合を調べ、100点まで磨き続ける
- 理由: ドメインに費用をかけているので、見合う流入が要る
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/island-misses.md#L18682` [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1262#issuecomment-6976349238)

### 11-19 LINEスタンプ第2弾は今は作らない（本人）

- 問い: LINEスタンプの第2弾を作るか
- 決めたこと: 今は作らない
- 選ばなかった案: 季節が変わったら作る
- 理由: 第1弾を特別にしたい
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/11/2026-11-19_2200_KjB_aBsTIf0.md` [↗](https://www.youtube.com/watch?v=KjB_aBsTIf0)

### 11-20 街のガイドの公開はAIの裁量に（本人）

- 問い: 街のガイドの公開判断
- 決めたこと: AIが確かめ表で見て公開し、本人には知らせる
- 選ばなかった案: 本人の確認を待つ
- 理由: 品質が水準に達した
- 決めた人: 本人
- 出典: `repo:live-streaming/site/content/cities.ts#L46`

### 11-20 インド企画「100食カレー食べるまで帰れま10」（本人）

- 問い: インド旅の主企画
- 決めたこと: インドで100食カレー食べるまで帰れま10（仮採用）
- 選ばなかった案: ムンバイ一都市の50品カレー地図 / 船・海岸・紅茶を主役にする企画
- 理由: インドが主役で全国の料理を食べながら周遊したいため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/life-ops/issues/126) `live-streaming:streams/2026/11/2026-11-20_2245_tr_YBmyLGUc.md` [↗](https://www.youtube.com/watch?v=tr_YBmyLGUc)

### 11-22 面の種類と切り口を整理（ADR 0002/0007）

- 問い: あやと島の情報の切り口
- 決めたこと: 面は種類を1つ持ち切り口は5つ。国は「旅」で束ねる
- 選ばなかった案: 地域で束ねる
- 理由: 責務分離
- 決めた人: 本人（仕様）／AI（設計）
- 出典: `repo:live-streaming/docs/adr/0002-axes-and-kinds.md#L9` `repo:live-streaming/docs/adr/0007-group-by-trip.md#L1`

### 11-22 「企画」を付箋に統合（ADR 0004/0006）

- 問い: 企画ページ・「いまどこ」ページを残すか
- 決めたこと: 企画は付箋に寄せ、表は1つ。伝説の企画は印として残す。「いまどこ」は畳む
- 選ばなかった案: 個別の面として残す
- 理由: 視聴者は付箋で企画を出している。伝説の企画は初見に面白い
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0004-projects-one-table.md#L9` `repo:live-streaming/docs/adr/0006-fold-next-and-now.md#L9`

### 11-22 大型機能の前に設計の関所（ADR 0008）

- 問い: 新機能の作り方
- 決めたこと: 面・道・表・大きい機能を足す前に設計の関所（/feature-design）を通す
- 選ばなかった案: 都度継ぎ足す
- 理由: 継ぎ足しで設計が崩れるのを防ぐ
- 決めた人: 本人（仕様）／AI（設計）
- 出典: `repo:live-streaming/docs/adr/0008-feature-design-gate.md#L9`

### 11-22 CLAUDE.mdと指摘記録を整理（ADR 0009/001

- 問い: AIへの指示書・ドキュメントの構成
- 決めたこと: CLAUDE.mdは2部構成、決まりは仕様に一本化
- 理由: 業界標準・厳密さ
- 決めた人: 本人（仕様）／AI（設計）
- 出典: `repo:live-streaming/docs/adr/0009-claude-md-two-parts.md#L9` `repo:live-streaming/docs/adr/0010-misses-to-spec.md#L9`

### 11-23 インド屋台飯100食の企画書を承認

- 問い: 次の大型配信企画
- 決めたこと: インド屋台飯100食、食べるまで出られません（インド・スリランカ）
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0018-upcoming-project-page.md#L9` [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1404)

### 11-23 島の投げ銭は案内鳥がチャットに1行

- 問い: 島の投げ銭を配信チャットでどう知らせるか
- 決めたこと: 配信中だけ、案内鳥のチャンネルで1行書く
- 選ばなかった案: 本人の鍵で書く / 配信外の分を次の配信でまとめて書く
- 理由: 視聴者向けには案内鳥と名乗る。配信していないときに投げられたら出さない
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0019-island-tip-chat-as-guide.md#L1`

### 11-23 ガイドを書かない街は記事の入口だけ

- 問い: 過去に行った街をどこまでガイド化するか
- 決めたこと: 18街は入口の面＋記事だけ
- 選ばなかった案: 全部ガイドにする
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0045-city-entry-page.md#L8`

### 11-23 12月はクリスマスの7段演出（本人）

- 問い: クリスマス以降の季節テーマ
- 決めたこと: A案とB案を混ぜたクリスマス、7段
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1034#issuecomment-7088502771)

### 11-26 ショートと島の記事を双方向リンク

- 問い: ショートとサイトの導線
- 決めたこと: ショートごとに島の記事を持ち、ショート・本編・記事を双方向リンク
- 理由: 検索とショートから配信・島へ人を呼ぶ
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0020-shorts-article-links.md#L10`

### 11-26 ショートは3つのペルソナに向けて作る（本人）

- 問い: ショートを誰に向けて作るか
- 決めたこと: 海外ハプニング・海外旅の情報・海外グルメに興味がある人
- 理由: 題が誰にも刺さらなくなっていたため
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1446#issuecomment-7192063851) [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1446#issuecomment-7202945549)

### 11-27 プロンプトは決まったことだけを書く

- 問い: 月末配信の授賞式の決まりの置き場
- 決めたこと: 仕様1枚に番号つきの条として置く
- 理由: 前回の指摘が永続化されていなかった
- 決めた人: 本人（仕様）／AI（置き場）
- 出典: `repo:live-streaming/docs/adr/0021-monthly-review-spec.md#L16`

### 11-28 11月授賞式後の指摘を12月から反映（本人）

- 問い: 月末配信の授賞式の構成（12月以降）
- 決めたこと: クイズに傾斜・流行語ランキング・面白コメント4選・付箋大賞なし・導線は翌日から
- 理由: 配信で使ったあとの実感
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0022-monthly-review-after-nov.md#L1` `repo:live-streaming/docs/island-misses.md#L19178`

### 11-28 投げ銭の呼び名を「ちゅ～る」に

- 問い: 島の投げ銭のブランディング
- 決めたこと: 面「あやと配信の応援所」・呼び名「ちゅ～る」
- 選ばなかった案: 「あやとに投げ銭」・円表記のまま
- 理由: 世界観（ピポ等の猫キャラ）に合わせる
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0024-island-tip-churu.md#L1` `repo:live-streaming/docs/adr/0024-island-tip-churu.md#L8`

### 11-28 2000人記念の機材はマイクに（本人）

- 問い: 2000人記念に買う機材
- 決めたこと: マイク
- 選ばなかった案: ジンバル / 通信環境の補強（SIM2枚・スターリンク）
- 理由: 風で声が消える。視聴者もマイク派が多い
- 決めた人: 本人
- ← 前の決定: 登録者2000人でジンバルを買う（2026-11-16）
- 出典: `live-streaming:streams/2026/11/2026-11-28_2001_Al2BOIKF7Ns.md` [↗](https://www.youtube.com/watch?v=Al2BOIKF7Ns) `live-streaming:streams/2026/11/2026-11-28_2001_Al2BOIKF7Ns.md`

### 11-28 ゲーム作りのリーダーを任命（本人）

- 問い: あやと島ゲームを誰と作るか
- 決めたこと: 常連の視聴者さんをプロジェクトリーダーに任命
- 理由: プログラミング経験が少しあると名乗り出た
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/11/2026-11-28_2001_Al2BOIKF7Ns.md` [↗](https://www.youtube.com/watch?v=Al2BOIKF7Ns) `live-streaming:streams/2026/11/2026-11-28_2001_Al2BOIKF7Ns.md`

### 11-28 手数料なしの投げ銭「あやチュール」（本人）

- 問い: 投げ銭の手数料をどう減らすか
- 決めたこと: あやと島に手数料なしの投げ銭機能「あやチュール」を作る
- 選ばなかった案: スパチャ / Doneru
- 理由: スパチャは約半分を取られ、Doneruは投げる側に20%かかる
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/11/2026-11-28_2001_Al2BOIKF7Ns.md` [↗](https://www.youtube.com/watch?v=Al2BOIKF7Ns) `live-streaming:streams/2026/11/2026-11-28_2001_Al2BOIKF7Ns.md`

### 11-29 Googleの表示名・メールは絶対に漏らさない

- 問い: 視聴者のGoogleアカウント情報の扱い
- 決めたこと: 保持しない・出さない
- 理由: プライバシー
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/island-misses.md#L19294` `repo:live-streaming/docs/adr/0030-no-google-account-name.md#L1`

### 11-29 タップタップ企画を11ヶ月で終了（本人）

- 問い: タップタップ企画を続けるか
- 決めたこと: 終了（ハートも集計されれば再開）
- 選ばなかった案: 全員がPCでタップして続ける
- 理由: ハートだけのタップが数えられず、続けると負担が大きい
- 決めた人: 本人
- 出典: `live-streaming:streams/2026/11/2026-11-29_2259_AaHIlPiYMdI.md` [↗](https://www.youtube.com/watch?v=AaHIlPiYMdI) `live-streaming:streams/2026/11/2026-11-29_2259_AaHIlPiYMdI.md`

### 12-01 応援所はGoogle審査が通るまで動線をつながない

- 問い: 応援所（島の投げ銭）をいつ公開するか
- 決めたこと: B: Googleの審査（#147）が通ってから道をつなぐ
- 選ばなかった案: A / C
- 理由: ログイン時に警告が出る状態で公開しない。すべて出来上がった状態で出したい
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1469#issuecomment-7256934371) `repo:live-streaming/docs/adr/0035-tip-release-after-google-review.md#L1`

### 12-01 配信エフェクトは島の応援にだけ出す

- 問い: 配信エフェクトを出す投げ銭の範囲
- 決めたこと: 島の応援だけ
- 選ばなかった案: スパチャ・Doneruを含む全部
- 理由: 島の投げ銭の魅力にする
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0036-tip-effects-island-only.md#L1`

### 12-01 エフェクトは応援する人が選べる（本人）

- 問い: 配信エフェクトを誰が選ぶか
- 決めたこと: 島で応援する人が額に応じて選ぶ
- 選ばなかった案: 額の段で自動に決まる
- 決めた人: 本人
- ← 前の決定: 当初は演出を額で自動に決める設計（2026-12-01）
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1481#issuecomment-7321391854) `repo:live-streaming/docs/adr/0038-tip-effects-viewer-chooses.md#L1`

### 12-01 当初は演出を額で自動に決める設計

- 問い: 配信エフェクトを誰が選ぶか
- 決めたこと: 額の段で自動（見る人は選ばない）
- 理由: 複雑な実装を先行しない
- 決めた人: AI
- 出典: `repo:live-streaming/docs/adr/0038-tip-effects-viewer-chooses.md#L8`

### 12-02 額ごとに選べる演出の数を決定（本人）

- 問い: 額ごとに選べる演出の数
- 決めたこと: A（その額までの段のぶん）、数は0・1・2・5・6・8・10
- 選ばなかった案: B（その額の段だけ）
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1481#issuecomment-7336725288) `repo:live-streaming/docs/adr/0039-tip-effects-choosable-counts.md#L1`

### 12-02 キャラクターの着せ替えを導入

- 問い: 視聴者キャラクターの絵の持ち方
- 決めたこと: 棚に複数持ち、視聴者本人が着る絵を選ぶ。小物はあとで重ねられる形。過去のカードも新しい絵で描く
- 選ばなかった案: 1人1枚の絵を上書き
- 理由: 1年ごとの描き直しで前の絵が消えていた
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0040-character-wardrobe.md#L1` `repo:live-streaming/docs/adr/0040-character-wardrobe.md#L8` [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1564#issuecomment-7361435815)

### 12-02 登録者を1人単位で見るのは諦める（本人）

- 問い: 登録者数の演出をどこまで作るか
- 決めたこと: 1人単位はやめ、2,000人の演出だけ
- 選ばなかった案: 1人ずつ数える / お祝いのおまけを足す
- 理由: 1人単位で読める公式の手段が無いから
- 決めた人: 本人
- 出典: [↗](https://github.com/Ayato-kosaka/live-streaming/issues/1547#issuecomment-7342866890)

### 12-04 小さな町のガイドは下限を求めない

- 問い: 小さな町のガイドの数の下限
- 決めたこと: 求めない（確かめられた全部でよし）
- 選ばなかった案: 一律の下限 / 公開の見送り
- 理由: 水増しや見送りを避ける
- 決めた人: 本人
- 出典: `repo:live-streaming/docs/adr/0046-small-town-bounds.md#L8`

### 12-05 総括の物差しは業界標準の全方位で（本人）

- 問い: 2026 年の総括を何の物差しで評価するか
- 決めたこと: 業界標準の全方位（生活の全領域を見る）
- 決めた人: 本人
- 出典: `life-ops#139 comment 7446730745`

### 12-07 総括は過去を正しく残すことを優先（本人）

- 問い: 2026 年の総括で何を優先するか
- 決めたこと: 今年何をしたかを正しい情報でまとめる（過去を優先）
- 選ばなかった案: 翌年の計画・タスクまで決める
- 決めた人: 本人
- 出典: `life-import セッションのチャット（第3回への音声の答え）`

### 12-07 未完了のやる・やらないは今は決めない（本人）

- 問い: 総括で見つかった未完了（予定・目標・アイデア）をどう扱うか
- 決めたこと: 棚卸しだけにして、続ける・やめるは今は決めない
- 選ばなかった案: AI の推奨どおり続ける・やめるを決める
- 理由: タスク管理は別でやっている
- 決めた人: 本人
- 出典: `life-import セッションのチャット（第3回への音声の答え）`

### 12-07 来年の目標は振り返りのあとで（本人）

- 問い: 2027 年の目標をいつ決めるか
- 決めたこと: 今年の振り返りのあと
- 選ばなかった案: 総括と同時に決める
- 理由: フェーズとしてまだ早い
- 決めた人: 本人
- 出典: `life-import セッションのチャット（第3回への音声の答え）`

### 12-07 なに食べよは今は保留（本人）

- 問い: なに食べよをどうするか
- 決めたこと: いまは保留
- 理由: 今は見られていない
- 決めた人: 本人
- 出典: `life-import セッションのチャット（第3回への音声の答え）`

### 12-07 期間の過ぎた目標の Issue は閉じない（本人）

- 問い: 期間が過ぎた目標の Issue を年末に閉じるか
- 決めたこと: 閉じない
- 選ばなかった案: 閉じる
- 決めた人: 本人
- 出典: `life-import セッションのチャット（第3回への音声の答え）`

### 12-07 sealbox の鍵は GitHub の secret に入れない（本人）

- 問い: sealbox の秘密鍵を GitHub の secret にも入れるか
- 決めたこと: 入れない（Drive の鍵を使う）
- 選ばなかった案: 入れる
- 理由: Google Drive でできるので要らない
- 決めた人: 本人
- 出典: `life-import セッションのチャット（第3回への音声の答え）`

