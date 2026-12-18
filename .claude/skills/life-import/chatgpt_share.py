#!/usr/bin/env python3
"""ChatGPT の共有リンクの会話を、番号つきの書き起こしにする。SKILL.md の 8 で使う。

  curl -s https://chatgpt.com/backend-api/share/<共有 id> -o <スクラッチ>/share.json   # 共有ページの HTML は中身が無い
  python3 .claude/skills/life-import/chatgpt_share.py text  <share.json> <transcript.md>
  python3 .claude/skills/life-import/chatgpt_share.py check <transcript.md> <hearing.jsonl>

text:  current_node から親をたどった 1 本の会話を、`### [n] role MM-DD HH:MM (content_type)` の見出しで書き出す（時刻は UTC）。
       音声の発話は audio_transcription の text を使う。音声は短い発話に細かく分かれる。
check: hearing.jsonl の出典のうち ref が「… [n]」で終わるものについて、quote が書き起こしの n 番（本人の発話）の
       部分文字列かを確かめる。引用は 1 つの発話の中から取る（発話をまたがない）。
共有リンクと書き起こしは私的な材料。リポジトリに置かない。
"""
import datetime
import json
import re
import sys


def text(src, out):
    d = json.load(open(src, encoding="utf-8"))
    m = d.get("mapping") or {}
    node, chain = d.get("current_node"), []
    while node:
        chain.append(node)
        node = m[node].get("parent")
    lines = []
    for nid in reversed(chain):
        msg = m[nid].get("message")
        if not msg:
            continue
        c = msg.get("content") or {}
        parts = []
        for p in c.get("parts") or []:
            if isinstance(p, str):
                parts.append(p)
            elif isinstance(p, dict) and p.get("text"):
                parts.append(p["text"])
        if not parts and c.get("content_type") == "text" and c.get("text"):  # code などの道具の中身は入れない
            parts.append(c["text"])
        t = "\n".join(x for x in parts if x).strip()
        if not t:
            continue
        ts = msg.get("create_time")
        ts = datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).strftime("%m-%d %H:%M") if ts else ""
        lines.append(f"### [{len(lines) + 1}] {msg['author']['role']} {ts} ({c.get('content_type')})\n{t}\n")
    open(out, "w", encoding="utf-8").write("\n".join(lines))
    print(f"{len(lines)} 発話を {out} に書いた（本人 {sum(' user ' in l.split(chr(10))[0] for l in lines)}）")


def load(path):
    msgs, cur, buf = {}, None, []
    for line in open(path, encoding="utf-8"):
        h = re.match(r"### \[(\d+)\] (\w+)", line)
        if h:
            if cur:
                msgs[cur[0]] = (cur[1], "".join(buf).strip("\n"))
            cur, buf = (int(h.group(1)), h.group(2)), []
        else:
            buf.append(line)
    if cur:
        msgs[cur[0]] = (cur[1], "".join(buf).strip("\n"))
    return msgs


def check(transcript, hearing):
    msgs, bad, n = load(transcript), 0, 0
    for line in open(hearing, encoding="utf-8"):
        r = json.loads(line)
        for s in r.get("sources", []):
            k = re.search(r"\[(\d+)\]$", s.get("ref", ""))
            if not k:
                continue
            n += 1
            role, t = msgs.get(int(k.group(1)), ("", ""))
            if role != "user" or s.get("quote", "") not in t:
                bad += 1
                print(f"合わない: {r['id']} {s['ref']}")
    print(f"引用 {n} 件 / 合わない {bad} 件")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    {"text": text, "check": check}[sys.argv[1]](*sys.argv[2:4])
