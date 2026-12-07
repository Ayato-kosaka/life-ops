#!/usr/bin/env python3
"""whatsapp_web.py が集めた JSON（トークごと）を、抜き出しのエージェントが読む字にする。SKILL.md の 3。

  python3 -I .claude/skills/life-import/whatsapp_text.py <raw/whatsapp/wa> <raw/whatsapp/text>

1 行 = 1 通: `YYYY-MM-DD HH:MM | 送り手 | 本文 [引用: …]`。日付は data-pre-plain-text の [H:MM, M/D/YYYY]（英語の表示は月/日）。
字の無い通知（写真・声・書類など）は日付を持たないので、直前の字の通知の日付を借りて `~` を付ける。
先頭行に題（相手の名前）が入るので、出したものは手元のスクラッチから外に出さない。
"""
import json, sys, os, re, glob
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
R = re.compile(r"\[(\d{1,2}):(\d\d), (\d{1,2})/(\d{1,2})/(\d{4})\] (.*?): $")
for f in sorted(glob.glob(f"{src}/[0-9]*.json")):
    d = json.load(open(f))
    lines, last = [], None
    for m in d["msgs"]:
        if m["pre"]:
            g = R.match(m["pre"])
            if g:
                hh, mm, mo, dd, yy, who = g.groups()
                last = f"{yy}-{int(mo):02d}-{int(dd):02d}"
                body = m["body"].replace("\n", " / ")
                q = f" [引用: {m['quoted'][:80]}]" if m.get("quoted") else ""
                lines.append(f"{last} {int(hh):02d}:{mm} | {who} | {body}{q}")
                continue
        kind = "写真" if m["img"] else "声" if m["audio"] else "動画" if m["video"] else "書類" if m["doc"] else "その他"
        raw = re.sub(r"\s+", " ", m.get("raw") or "")[:160]
        lines.append(f"{(last or '????-??-??')}~ {m.get('time','')} | {'自分' if m['out'] else '相手'} | ({kind}) {raw}")
    head = f"# chat {os.path.basename(f)[:3]} title={d['title']} last={d['last']} stop={d['stop']} n={len(d['msgs'])}\n"
    open(f"{out}/{os.path.basename(f)[:3]}.txt", "w").write(head + "\n".join(lines) + "\n")
print("ok", len(glob.glob(f"{out}/*.txt")))
