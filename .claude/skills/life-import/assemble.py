#!/usr/bin/env python3
"""作業ディレクトリの成果物（review/ と review-public/）を組み立てる。SKILL.md の 5-7 で使う。

  python3 .claude/skills/life-import/assemble.py <スクラッチ> <YYYY>

<スクラッチ> の中の次を読む（SKILL.md の作業ディレクトリの並び）:
  synth/{goals,decisions,learnings,open-items,handover-<翌年>}[.public].md   分析の 4 本の出力
  synth/months[.public].md                                                   月別の物語（## YYYY-MM で区切る）
  synth/places.md  synth/knowledge-candidates.md  synth/questions-{A,B,C,D}.md
  synth/reflection-prompt[-<回>][.public].md                                  振り返りのプロンプト（reflection.py が作る。無ければ置かない）
  final/review/                 lifelog render の下書き（全体版）
  final/review-public-render/   lifelog render の下書き（public.jsonl から）
  final/adjudication-notes.md   統合の判定で見つけた食い違い
書き出す先: <スクラッチ>/work<YYYY>/review/ と review-public/（summary.md は自分で書いて置いておく。ここでは触らない）
公開版から公開しないレコードの [id] を外すのは、このあと `lifelog.mjs cite-check --public ... --strip` で行う。
"""
import glob
import os
import re
import shutil
import sys

S, YEAR = sys.argv[1], sys.argv[2]
NEXT = str(int(YEAR) + 1)
W = f"{S}/work{YEAR}"

# 作業中のパスを、置いたあとの名前に直す
REPL = [
    ("`final/merged.jsonl`", "`ledger/merged.jsonl`"),
    ("`final/review/gaps.md`", "`gaps.md`"),
    ("`synth/places.md`", "`places.md`"),
    ("`final/adjudication-notes.md`", "`contradictions.md`"),
    ("`final/review/open-items.md`", "`records/open-items.md`"),
    ("`final/review/questions.md`", "`questions.md`"),
    ("、まだ `merged.jsonl` に入っていない", ""),
]


def clean(t):
    for a, b in REPL:
        t = t.replace(a, b)
    return re.sub(r"担当 ?[A-D] ?の下書き[^。\n]*。\s*", "", t)


def rd(p):
    return open(p, encoding="utf-8").read()


def wr(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(t)


def month_sections(t):
    pat = rf"^## ({YEAR}-\d\d)[^\n]*\n(.*?)(?=^## {YEAR}-\d\d|\Z)"
    return {m.group(1): m.group(2).strip() for m in re.finditer(pat, t, re.S | re.M)}


def build(dst, render, suffix, extra):
    for d in ["months", "records"]:
        shutil.rmtree(f"{dst}/{d}", ignore_errors=True)
    for name in ["goals", "decisions", "learnings", "open-items", f"handover-{NEXT}"]:
        wr(f"{dst}/{name}.md", clean(rd(f"{S}/synth/{name}{suffix}.md")))
    for name, src in extra.items():
        wr(f"{dst}/{name}", clean(rd(src)))
    wr(f"{dst}/timeline.md", rd(f"{render}/timeline.md"))
    wr(f"{dst}/gaps.md", rd(f"{S}/final/review/gaps.md"))  # 件数だけなので全体版と同じ
    for name in ["goals", "decisions", "learnings", "open-items"]:
        wr(f"{dst}/records/{name}.md", rd(f"{render}/{name}.md"))
    story = month_sections(rd(f"{S}/synth/months{suffix}.md"))
    for f in sorted(os.listdir(f"{render}/months")):
        ym = f[:-3]
        body = re.sub(r"^# [^\n]*\n", "", rd(f"{render}/months/{f}"), count=1)
        head = f"# {ym}\n\n## この月の物語\n\n{story.get(ym, '（物語は書いていない）')}\n\n## この月の記録（全件）\n"
        wr(f"{dst}/months/{f}", head + re.sub(r"^## ", "### ", body, flags=re.M))


def prompt(suffix):
    out = {}
    for p in sorted(glob.glob(f"{S}/synth/reflection-prompt*{suffix}.md")):
        m = re.fullmatch(rf"reflection-prompt(-\d+)?{re.escape(suffix)}\.md", os.path.basename(p))
        if m:
            out[f"reflection-prompt{m.group(1) or ''}.md"] = p
    return out


build(f"{W}/review", f"{S}/final/review", "", {
    "places.md": f"{S}/synth/places.md",
    "knowledge-candidates.md": f"{S}/synth/knowledge-candidates.md",
    "contradictions.md": f"{S}/final/adjudication-notes.md",
    **prompt(""),
})
q = f"# 本人に聞くこと（{YEAR}）\n\n分析の 4 本が記録から決められなかったこと（1〜4 章）と、レコードごとの問い（5 章）。\n\n"
for i, k in enumerate("ABCD", 1):
    part = re.sub(r"^## ", "### ", clean(rd(f"{S}/synth/questions-{k}.md")), flags=re.M)
    q += re.sub(r"^# ", f"## {i}. ", part, count=1, flags=re.M) + "\n\n"
rq = re.sub(r"^# [^\n]*\n", "", rd(f"{S}/final/review/questions.md"), count=1)
q += "## 5. レコードごとの問い\n\n" + re.sub(r"^#", "##", rq, flags=re.M)
wr(f"{W}/review/questions.md", q)
build(f"{W}/review-public", f"{S}/final/review-public-render", ".public", prompt(".public"))
print(f"組み立てた: {W}/review/ と {W}/review-public/（summary.md は自分で書く）")
