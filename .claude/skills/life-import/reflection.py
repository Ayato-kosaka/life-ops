#!/usr/bin/env python3
"""一年を振り返る音声セッションのプロンプトを、その年の記録で埋めて作る。SKILL.md の 5-6 で使う。

  python3 .claude/skills/life-import/reflection.py <スクラッチ> <YYYY> <呼び方>

読むもの:
  prompts/annual-reflection.md                      ひな形（「## ここから下をそのまま渡す」から下を使う）
  knowledge/health/sustainable-pace.md              持続的に走る方法（8 つの型の表）
  <スクラッチ>/synth/reflection-inputs[.public].md  自分で書く材料（下の見出しごと）
  <スクラッチ>/synth/months[.public].md             月別の物語（## YYYY-MM で区切る）
  <スクラッチ>/synth/reflection-followup-<回>[.public].md  2 回目からの続きの回に渡す「前回までに話したこと」（あれば）
書き出す先: <スクラッチ>/synth/reflection-prompt[.public].md（assemble.py が review/ と review-public/ に置く）
  続きの回があれば reflection-prompt-<回>[.public].md も。初回の版の「前回までに話したこと」は「なし（初回）」になる。

reflection-inputs の見出し（## で始める。中身はそのまま差し込む）:
  記録の範囲 / 数字 / 居場所 / 目標と実績 / 大きな判断 / 私の言葉 / 考えたいこと / AI の見立て / 悩みと解決策 / 目標の形
  （考えたいこと は、本人が誕生日や年末などに「これを考えたい」と言った話。無い年は書かなくてよい）
  （悩みと解決策 は、カウンセリング・相談・日報で言葉にした悩みと、出した解決策と、記録で見る効き目。8 の段で使う）
  （目標の形 は、その年の年間目標の Issue の骨組み。最後の回に来年の目標を同じ形で決める。額は書かない）
渡す先は外のサービスなので、出典の [id] と「金額あり」の印をここで外す。金額そのものは材料に書かない。
"""
import glob
import os
import re
import sys

S, YEAR, NAME = sys.argv[1], sys.argv[2], sys.argv[3]
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
SPLIT = "## ここから下をそのまま渡す"
KEYS = {
    "記録の範囲": "{{記録の範囲と、記録の薄いところ}}",
    "数字": "{{数字の表}}",
    "居場所": "{{居場所の流れ}}",
    "目標と実績": "{{目標と実績の表}}",
    "大きな判断": "{{判断の一覧}}",
    "私の言葉": "{{本人の発言の抜粋}}",
    "考えたいこと": "{{考えたいと言っていたこと}}",
    "AI の見立て": "{{ライフホイールの AI の見立て}}",
    "悩みと解決策": "{{悩みと解決策}}",
    "目標の形": "{{今年の目標の形}}",
}


def rd(p):
    return open(p, encoding="utf-8").read()


def strip(t):
    t = re.sub(r"[ \t]*\[[A-Za-z][\w-]*-[0-9a-f]{4,}\]", "", t)  # [streams-h1-0054] [L2026-2dd545a9]
    t = re.sub(r"[ \t]*`(?:ledger/merged\.jsonl|places\.md|months/)`", "", t)
    t = re.sub(r"（金額あり）|、?金額あり(?=）)|金額あり[、。]?", "", t)
    t = t.replace("（）", "")
    t = re.sub(r"^[ \t]*-[ \t]*\n", "", t, flags=re.M)  # 出典だけだった行
    return re.sub(r"[ \t]+$", "", t, flags=re.M)


def sections(t):
    return {m.group(1).strip(): m.group(2).strip()
            for m in re.finditer(r"^## ([^\n]+)\n(.*?)(?=^## |\Z)", t, re.S | re.M)}


def months(t):
    out = []
    for m in re.finditer(rf"^## ({YEAR}-\d\d)[^\n]*\n(.*?)(?=^## {YEAR}-\d\d|\Z)", t, re.S | re.M):
        body = "\n".join(l for l in m.group(2).strip().splitlines() if not l.startswith("- 材料の薄さ"))
        out.append(f"##### {int(m.group(1)[5:])} 月\n\n{body}")
    return "\n\n".join(out)


def pace():
    rows = [l for l in rd(f"{ROOT}/knowledge/health/sustainable-pace.md").splitlines()
            if re.match(r"\| \d+ \|", l)]
    out = []
    for r in rows:
        c = [x.strip() for x in r.strip("|").split("|")]
        out.append(f"{c[0]}. {c[1]} — {c[2]}（崩れる形: {c[3]}）")
    return "\n".join(out)


tmpl = rd(f"{ROOT}/prompts/annual-reflection.md")
body = tmpl[tmpl.index(SPLIT) + len(SPLIT):].strip()
for suffix in ["", ".public"]:
    src = f"{S}/synth/reflection-inputs{suffix}.md"
    if not os.path.exists(src):
        continue
    sec = sections(rd(src))
    t = body.replace("{{YYYY}}", YEAR).replace("{{翌年}}", str(int(YEAR) + 1)).replace("{{名前の呼び方}}", NAME)
    for k, ph in KEYS.items():
        t = t.replace(ph, sec.get(k, "（記録なし）"))
    t = t.replace("{{月ごとの出来事・決めたこと・気分（出典の id は外す）}}", months(rd(f"{S}/synth/months{suffix}.md")))
    t = t.replace("{{型の一覧}}", pace())
    rounds = [("", "", "なし（初回）")]
    for f in sorted(glob.glob(f"{S}/synth/reflection-followup-*{suffix}.md")):
        n = re.match(r"reflection-followup-(\d+)", os.path.basename(f))
        if n and f.endswith(f"{n.group(0)}{suffix}.md"):
            rounds.append((f"-{n.group(1)}", f"（第 {n.group(1)} 回）", rd(f).strip()))
    for tag, label, prev in rounds:
        u = t.replace("{{前回までに話したこと}}", prev)
        left = re.findall(r"\{\{[^}]+\}\}", u)
        if left:
            sys.exit(f"埋まっていない: {left}")
        head = (f"# {YEAR} 年を振り返る音声セッションのプロンプト{label}\n\n"
                f"ChatGPT などの音声チャットに渡す本文。ひな形は `prompts/annual-reflection.md`、記録はこのフォルダの各ファイル。"
                f"区切り線から下が本文。\n\n---\n\n")
        out = f"{S}/synth/reflection-prompt{tag}{suffix}.md"
        open(out, "w", encoding="utf-8").write(head + strip(u) + "\n")
        print(f"書いた: {out}（{len(strip(u))} 字）")
