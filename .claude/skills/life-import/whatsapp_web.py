#!/usr/bin/env python3
"""WhatsApp Web（EC2 の Chrome、束 whatsapp）の、ある年に動いたトークを 1 件ずつ開いて、上へ流しながら集める。SKILL.md の 2。

  ec2.py put .claude/skills/life-import/whatsapp_web.py /home/ubuntu/xfer/whatsapp_web.py
  （EC2 で）cd /home/ubuntu/cdp && nohup python3 /home/ubuntu/xfer/whatsapp_web.py <YYYY> > /home/ubuntu/xfer/wa_log.txt 2>&1 < /dev/null &

書き出す先: /home/ubuntu/xfer/wa/NNN.json（1 トーク）と index.json（一覧の全行と、開いた・飛ばした理由）。
途中で止めて流し直すと、index.json で読み終えたトークを飛ばして続ける。
名前と本文はファイルにだけ書き、ログには番号と件数だけを出す。未読のあるトークは開かない（開くと既読が付く）。
持ち帰りは SKILL.md の「EC2 から暗号化して持ち帰る」、手元で字にするのは whatsapp_text.py。

stop の意味: reached-earlier-year（その年より前まで流した）/ no-more（Web が持っている分を読み切った）/
web-limit:<M/D/YYYY>（それより前はスマホにしか無い）/ max（回数の上限）。
"""
import sys, time, json, re, os; sys.path.insert(0, "/home/ubuntu/cdp")
from cdp import *
YEAR = int(sys.argv[1])
OUT = "/home/ubuntu/xfer/wa"; os.makedirs(OUT, exist_ok=True)
t = tab("whatsapp")
def log(*a): print(time.strftime("%H:%M:%S"), *a, flush=True)
ROWS = "[...document.querySelectorAll('#pane-side [role=row]')]"
# 一覧の行の最終日は、今日なら時刻・1 週間以内なら曜日・それより前は M/D/YYYY（英語の表示）
def visible():
    return json.loads(t.js("JSON.stringify(" + ROWS + r""".map((r,i)=>{const s=r.querySelector('span[title]');const lines=r.innerText.split('\n');
      const d=lines.find(x=>/^(\d{1,2}:\d\d|\d{1,2}\/\d{1,2}\/\d{4}|Yesterday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/.test(x.trim()))||'';
      return [i, s?s.getAttribute('title'):lines[0], d.trim(), !!r.querySelector('[aria-label*=nread i]')];}))""") or "[]")
def year_of(d):
    m = re.match(r"\d{1,2}/\d{1,2}/(\d{4})$", d)
    return int(m.group(1)) if m else (time.localtime().tm_year if d else None)
SNAP = r"""(()=>{const m=document.querySelector('#main'); if(!m) return '[]';
 return JSON.stringify([...m.querySelectorAll('[role=row]')].map(r=>{const d=r.querySelector('[data-id]'); if(!d) return null;
  const p=d.querySelector('[data-pre-plain-text]'); const body=p?[...p.querySelectorAll('span.selectable-text')].map(s=>s.innerText).join('\n'):'';
  const q=d.querySelector('[aria-label="Quoted message"]');
  const times=[...d.querySelectorAll('span,button')].map(s=>(s.innerText||'').trim()).filter(x=>/^\d{1,2}:\d\d$/.test(x));
  return {id:d.getAttribute('data-id'), pre:p?p.getAttribute('data-pre-plain-text'):null, body,
   quoted:q?q.innerText.slice(0,200):null,
   out: !!(d.closest('.message-out')||d.querySelector('.message-out')||d.querySelector('[data-icon*=check]')),
   img:!!d.querySelector('img[src^=blob], [aria-label="Open picture"]'), audio:!!d.querySelector('audio,[data-icon*=ptt],[data-icon*=audio],[aria-label*=oice]'),
   video:!!d.querySelector('video,[data-icon*=video-pip],[aria-label*="Play video"]'), doc:!!d.querySelector('[data-icon*=document],[title^=Download]'),
   raw: p?'':r.innerText.slice(0,300), time: times[times.length-1]||''};}).filter(Boolean));})()"""
SC = r"""(()=>{const m=document.querySelector('#main'); for(const e of m.querySelectorAll('div')){const s=getComputedStyle(e); if((s.overflowY=='auto'||s.overflowY=='scroll') && e.scrollHeight>e.clientHeight+20) return e;} return null;})()"""
def pre_year(pre):
    m = re.search(r"/(\d{4})\]", pre or "")
    return int(m.group(1)) if m else None
def scrape(title):
    msgs, order, still, asked, it = {}, [], 0, 0, 0
    stop = "max"
    while it < 400:
        it += 1
        snap = json.loads(t.js(SNAP) or "[]")
        new = 0
        ids = [s["id"] for s in snap]
        for k, s in enumerate(snap):
            if s["id"] not in msgs:
                msgs[s["id"]] = s; new += 1
                nxt = next((x for x in ids[k+1:] if x in order), None)
                order.insert(order.index(nxt) if nxt else len(order), s["id"])
        ys = [pre_year(msgs[i]["pre"]) for i in order if msgs[i]["pre"]]
        if ys and min(y for y in ys if y) < YEAR:
            stop = "reached-earlier-year"; break
        still = 0 if new else still + 1
        if still >= 4:
            lim = t.js(r"""(()=>{const m=document.querySelector('#main'); const x=(m.innerText||'').match(/see older messages from before ([0-9\/]+)/i); return x? x[1] : '';})()""")
            if lim:
                stop = "web-limit:" + lim; break
            hint = t.js(r"""(()=>{const m=document.querySelector('#main'); const e=[...m.querySelectorAll('button,[role=button]')].find(x=>/get older messages|click here/i.test(x.innerText||'')); if(!e) return ''; e.click(); return 'clicked';})()""")
            if hint and asked < 2:
                asked += 1; still = 0; log("  asked phone for older"); time.sleep(10); continue
            stop = "no-more"; break
        t.js(f"(()=>{{const e={SC}; if(e) e.scrollTop=0;}})()")
        time.sleep(2.2)
    return [msgs[i] for i in order], stop
def find_row(title):
    # 一覧は仮想化されていて、流すと行の入れ物が使い回される。番号ではなく題で毎回探す
    return f"{ROWS}.find(r=>{{const s=r.querySelector('span[title]'); return s && s.getAttribute('title')==={json.dumps(title)};}})"
def open_row(title):
    before = t.js("(()=>{const h=document.querySelector('#main header'); return h? h.innerText : ''})()") or ""
    if not t.js(f"(()=>{{const r={find_row(title)}; if(!r) return false; r.scrollIntoView({{block:'center'}}); return true;}})()"):
        return False
    time.sleep(1.2)
    c = t.js(f"""(()=>{{const r={find_row(title)}; if(!r) return null; const g=r.querySelector('[role=gridcell][tabindex="0"]')||r; const b=g.getBoundingClientRect(); const p=document.querySelector('#pane-side').getBoundingClientRect(); if(b.y<p.y||b.y+b.height>p.y+p.height) return null; return [b.x+b.width/2, b.y+b.height/2];}})()""")
    if not c: return False
    t.call("Input.dispatchMouseEvent", type="mouseMoved", x=c[0], y=c[1])
    t.call("Input.dispatchMouseEvent", type="mousePressed", x=c[0], y=c[1], button="left", clickCount=1, buttons=1)
    time.sleep(0.1)
    t.call("Input.dispatchMouseEvent", type="mouseReleased", x=c[0], y=c[1], button="left", clickCount=1)
    for _ in range(10):
        time.sleep(1)
        h = t.js("(()=>{const h=document.querySelector('#main header'); return h? h.innerText : ''})()") or ""
        if h.find(title) >= 0:
            time.sleep(2); return True
    return False
prev = json.load(open(f"{OUT}/index.json")) if os.path.exists(f"{OUT}/index.json") else []
index = [x for x in prev if x.get("stop")]
done = {f"{x['title']}|{x['last']}" for x in index}
idx, old_streak = max([x["n"] for x in index] or [0]), 0
t.js("document.querySelector('#pane-side').scrollTop=0"); time.sleep(1.5)
for page in range(80):
    for i, title, d, unread in visible():
        key = f"{title}|{d}"
        if key in done or not d: continue
        done.add(key)
        y = year_of(d)
        if y and y < YEAR:
            old_streak += 1; index.append({"n": None, "title": title, "last": d, "skip": f"before-{YEAR}"}); continue
        old_streak = 0
        if unread:
            index.append({"n": None, "title": title, "last": d, "skip": "unread"}); log("skip unread"); continue
        idx += 1
        # 開く前に一覧が動いていることがあるので、題で探し直す
        if not open_row(title):
            index.append({"n": idx, "title": title, "last": d, "skip": "open-failed"}); log(f"{idx:03d} open-failed"); continue
        msgs, stop = scrape(title)
        json.dump({"title": title, "last": d, "stop": stop, "msgs": msgs}, open(f"{OUT}/{idx:03d}.json", "w"), ensure_ascii=False)
        ds = [re.search(r"(\d{1,2})/\d{1,2}/(\d{4})\]", m["pre"]) for m in msgs if m["pre"]]
        first = min((f"{x.group(2)}-{int(x.group(1)):02d}" for x in ds if x), default="-")
        log(f"{idx:03d} msgs={len(msgs)} text={sum(1 for m in msgs if m['pre'])} first={first} stop={stop}")
        index.append({"n": idx, "title": title, "last": d, "stop": stop, "msgs": len(msgs)})
        json.dump(index, open(f"{OUT}/index.json", "w"), ensure_ascii=False)
    if old_streak >= 8: break  # 一覧は新しい順（固定したトークは上）。その年より前が 8 行続いたら終わり
    moved = t.js("(()=>{const p=document.querySelector('#pane-side'); const b=p.scrollTop; p.scrollTop=b+p.clientHeight*0.8; return p.scrollTop!==b;})()")
    time.sleep(1.5)
    if not moved: break
json.dump(index, open(f"{OUT}/index.json", "w"), ensure_ascii=False)
log("DONE opened", idx, "skipped", sum(1 for x in index if x.get("skip")))
