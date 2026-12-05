#!/usr/bin/env node
// 人生ログ ledger（JSONL）の道具。依存なし（Node 18+）。
// 決まりは governance/life-archive.md、レコードの形は tools/lifelog/schema.json。
// 使い方は `node tools/lifelog/lifelog.mjs help` または tools/lifelog/README.md。

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";

const HELP = `Usage: node tools/lifelog/lifelog.mjs <command> [options]

Commands:
  validate <ledger.jsonl...>                 形と決まり（予定を完了にしない・出典必須 など）を検査する
  dupes    <ledger.jsonl...> [--min 0.3]     源をまたいだ重複の候補を JSON で出す（判定は人か AI が行う）
  merge    <ledger.jsonl...> --out <file> [--resolve <resolve.json>] [--auto 0.8]
                                             重複を束ねて 1 本の ledger にする。食い違いは variants に残す
  coverage <ledger.jsonl> [--year 2026]      月 × 領域の件数と空白を Markdown で出す
  render   <ledger.jsonl> --year 2026 --out <dir> [--max-sensitivity private]
                                             年表・月別・目標・意思決定・学び・未完了・空白・質問の下書きを書き出す
  filter   <ledger.jsonl...> --max-sensitivity public [--hold-travel YYYY-MM-DD..YYYY-MM-DD] [--out <file>]
                                             重さが上限以下のレコードだけを出す（公開用の ledger を作る）。
                                             --hold-travel: 旅・移動（area=travel）の出来事・予定のうち、その期間にかかるものも出さない
                                             （いまの居場所と直近の行き先を公開しないため。成果・数値・知識・学びは出す）
  public-check <file...>                     公開してはいけないもの（金額・連絡先・口座らしき数字・private/secret）を探す
  cite-check <file.md...> --ledger <merged.jsonl> [--public <public.jsonl>] [--strip]
                                             文書が引く [id] が ledger にあるかを確かめる（源の id が統合で消えていないか）。
                                             --public: 公開版が公開しないレコードを引いていないかも見る。
                                             --strip: 公開しないレコードを指す [id] を文書から外す（本文は残す）

resolve.json: {"merge": [["id1","id2",...], ...],      同じ事実を束ねる
               "link": [["予定や目標のid","実績のid"], ...],   別の事実として残し、互いに link: タグで結ぶ
               "keep_apart": [["id1","id2"], ...],     自動で束ねない
               "milestone": ["id", ...]}              年表に載せる節目（源の id でも統合後の id でも可。@timeline タグが付く）`;

// ---------- 共通 ----------

const KINDS = ["event", "activity", "achievement", "metric", "decision", "knowledge", "failure", "lesson",
  "value_shift", "health", "todo", "goal", "plan", "idea", "memory"];
const AREAS = ["work", "product", "streaming", "travel", "life", "health", "finance", "legal", "learning",
  "relationships", "hobby", "tools"];
// 予約したタグ: link:<id>（つながり）と @timeline（年表に載せる節目。resolve.json の milestone で付く）
const TIMELINE_TAG = "@timeline";
const EPISTEMIC = ["fact", "self_statement", "ai_inference"];
const SENSITIVITY = ["public", "private", "secret"];
const STATUS = ["planned", "in_progress", "done", "abandoned", "unknown", null];
const NEEDS_STATUS = new Set(["goal", "plan", "todo", "idea"]);
const AREA_LABEL = { work: "仕事", product: "プロダクト", streaming: "配信", travel: "旅・移動", life: "生活",
  health: "健康", finance: "お金", legal: "税・法務", learning: "学び", relationships: "人間関係", hobby: "趣味", tools: "道具" };
const KIND_LABEL = { event: "出来事", activity: "活動", achievement: "成果", metric: "数値", decision: "決定",
  knowledge: "知識", failure: "失敗", lesson: "学び", value_shift: "価値観", health: "健康", todo: "TODO",
  goal: "目標", plan: "予定", idea: "アイデア", memory: "思い出" };
const EPI_MARK = { fact: "", self_statement: "（本人）", ai_inference: "（推測）" };

function parseArgs(argv) {
  const [command, ...rest] = argv;
  const opts = { _: [] };
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a.startsWith("--")) {
      const next = rest[i + 1];
      if (next === undefined || next.startsWith("--")) opts[a.slice(2)] = true;
      else opts[a.slice(2)] = rest[++i];
    } else opts._.push(a);
  }
  return { command, opts };
}

function fail(message) {
  const err = new Error(message);
  err.userError = true;
  throw err;
}

async function readLedger(file) {
  const text = await readFile(file, "utf8");
  const out = [];
  text.split("\n").forEach((line, i) => {
    if (!line.trim()) return;
    try {
      out.push({ ...JSON.parse(line), __file: file, __line: i + 1 });
    } catch (e) {
      out.push({ __file: file, __line: i + 1, __parseError: e.message });
    }
  });
  return out;
}

async function readAll(files) {
  if (!files.length) fail("ledger ファイルを指定してください");
  return (await Promise.all(files.map(readLedger))).flat();
}

const strip = (r) => Object.fromEntries(Object.entries(r).filter(([k]) => !k.startsWith("__")));

// 日付 → [始まり, 終わり]（YYYY-MM-DD の文字列）。unknown は null
function dateRange(d) {
  if (!d || d === "unknown") return null;
  const lastDay = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
  const one = (s, end) => {
    let m;
    if ((m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/))) return s;
    if ((m = s.match(/^(\d{4})-(\d{2})$/))) return end ? `${s}-${String(lastDay(+m[1], +m[2])).padStart(2, "0")}` : `${s}-01`;
    if ((m = s.match(/^(\d{4})$/))) return end ? `${s}-12-31` : `${s}-01-01`;
    return undefined;
  };
  const [a, b] = d.includes("..") ? d.split("..") : [d, d];
  const s = one(a.trim(), false);
  const e = one(b.trim(), true);
  return s && e ? [s, e] : undefined;
}

const PRECISION_RANK = { day: 0, range: 1, month: 2, year: 3, unknown: 4 };

// ---------- 類似度（日本語でも効くよう文字の 2-gram で測る） ----------

function grams(s) {
  const t = String(s || "").toLowerCase().replace(/[\s、。・「」『』（）()\[\]【】!！?？,.:：;；"'`~〜\-—–_/]/g, "");
  const g = new Set();
  for (let i = 0; i < t.length - 1; i++) g.add(t.slice(i, i + 2));
  if (t.length === 1) g.add(t);
  return g;
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}
function overlaps(r1, r2) {
  const a = dateRange(r1.date);
  const b = dateRange(r2.date);
  if (!a || !b) return false;
  return a[0] <= b[1] && b[0] <= a[1];
}
function similarity(r1, r2) {
  const t = jaccard(grams(r1.title), grams(r2.title));
  const s = jaccard(grams(r1.summary), grams(r2.summary));
  return Math.max(t, s * 0.9, (t + s) / 2);
}

// ---------- validate ----------

function check(r) {
  const errs = [];
  const warns = [];
  if (r.__parseError) return { errs: [`JSON として読めない: ${r.__parseError}`], warns };
  for (const k of ["id", "date", "date_precision", "kind", "area", "title", "summary", "epistemic", "sources", "sensitivity", "confidence"]) {
    if (r[k] === undefined || r[k] === "") errs.push(`${k} が無い`);
  }
  if (r.kind && !KINDS.includes(r.kind)) errs.push(`kind が不正: ${r.kind}`);
  if (r.area && !AREAS.includes(r.area)) errs.push(`area が不正: ${r.area}`);
  if (r.epistemic && !EPISTEMIC.includes(r.epistemic)) errs.push(`epistemic が不正: ${r.epistemic}`);
  if (r.sensitivity && !SENSITIVITY.includes(r.sensitivity)) errs.push(`sensitivity が不正: ${r.sensitivity}`);
  if (r.status !== undefined && !STATUS.includes(r.status)) errs.push(`status が不正: ${r.status}`);
  if (r.date !== undefined && dateRange(r.date) === undefined) errs.push(`date の形が不正: ${r.date}`);
  if (r.date_precision && !(r.date_precision in PRECISION_RANK)) errs.push(`date_precision が不正: ${r.date_precision}`);
  if (Array.isArray(r.sources) && r.sources.length === 0) errs.push("sources が空（出典の無いレコードは置かない）");
  if (Array.isArray(r.sources)) r.sources.forEach((s, i) => { if (!s?.ref) errs.push(`sources[${i}].ref が無い`); });
  if (NEEDS_STATUS.has(r.kind) && (r.status === undefined || r.status === null)) errs.push(`${r.kind} には status が要る`);
  // 予定・目標・アイデアを「done」にするのは実行の証拠があるときだけ（link: タグか fact の出典）
  if (["plan", "idea"].includes(r.kind) && r.status === "done" && !(r.tags || []).some((t) => t.startsWith("link:"))) {
    warns.push(`${r.kind} が done だが実行の証拠（link: タグ）が無い。実行は別レコード（event/achievement）で書く`);
  }
  if (r.epistemic === "ai_inference" && r.confidence === "high") warns.push("推測なのに confidence=high");
  if (r.sensitivity !== "secret" && moneyLike(`${r.title} ${r.summary}`)) {
    warns.push("金額らしき表記がある。金額は sensitivity=secret にして summary には書かない");
  }
  return { errs, warns };
}

async function cmdValidate(opts) {
  const recs = await readAll(opts._);
  const ids = new Map();
  let nErr = 0;
  let nWarn = 0;
  for (const r of recs) {
    const { errs, warns } = check(r);
    if (r.id) {
      if (ids.has(r.id)) errs.push(`id が重複: ${r.id}（${ids.get(r.id)} と）`);
      else ids.set(r.id, `${r.__file}:${r.__line}`);
    }
    for (const e of errs) console.log(`ERROR ${r.__file}:${r.__line} ${r.id ?? ""} ${e}`);
    for (const w of warns) console.log(`WARN  ${r.__file}:${r.__line} ${r.id ?? ""} ${w}`);
    nErr += errs.length;
    nWarn += warns.length;
  }
  console.log(`${recs.length} 件 / エラー ${nErr} / 注意 ${nWarn}`);
  if (nErr) process.exitCode = 1;
}

// ---------- dupes / merge ----------

function candidatePairs(recs, min) {
  const byMonth = new Map();
  recs.forEach((r, i) => {
    const rg = dateRange(r.date);
    if (!rg) return;
    for (let m = rg[0].slice(0, 7); m <= rg[1].slice(0, 7); m = nextMonth(m)) {
      if (!byMonth.has(m)) byMonth.set(m, []);
      byMonth.get(m).push(i);
    }
  });
  const seen = new Set();
  const pairs = [];
  for (const idx of byMonth.values()) {
    for (let x = 0; x < idx.length; x++) {
      for (let y = x + 1; y < idx.length; y++) {
        const i = idx[x];
        const j = idx[y];
        const key = i < j ? `${i}:${j}` : `${j}:${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const a = recs[i];
        const b = recs[j];
        if (a.__file === b.__file) continue; // 同じ源の中の重複は抽出側の責任
        if (!overlaps(a, b)) continue;
        const sim = similarity(a, b);
        if (sim >= min) pairs.push({ i, j, sim });
      }
    }
  }
  return pairs.sort((p, q) => q.sim - p.sim);
}

function nextMonth(m) {
  let [y, mo] = m.split("-").map(Number);
  mo++;
  if (mo > 12) { mo = 1; y++; }
  return `${y}-${String(mo).padStart(2, "0")}`;
}

async function cmdDupes(opts) {
  const recs = (await readAll(opts._)).filter((r) => !r.__parseError);
  const pairs = candidatePairs(recs, Number(opts.min ?? 0.3));
  const out = pairs.map(({ i, j, sim }) => ({
    sim: Math.round(sim * 100) / 100,
    a: { id: recs[i].id, date: recs[i].date, kind: recs[i].kind, title: recs[i].title },
    b: { id: recs[j].id, date: recs[j].date, kind: recs[j].kind, title: recs[j].title },
  }));
  console.log(JSON.stringify(out, null, 1));
}

class UnionFind {
  constructor(n) { this.p = Array.from({ length: n }, (_, i) => i); }
  find(x) { while (this.p[x] !== x) x = this.p[x] = this.p[this.p[x]]; return x; }
  union(a, b) { this.p[this.find(a)] = this.find(b); }
}

const EPI_RANK = { fact: 0, self_statement: 1, ai_inference: 2 };
const CONF_RANK = { high: 0, medium: 1, low: 2 };
const SENS_RANK = { public: 0, private: 1, secret: 2 };

function uniqBy(arr, key) {
  const m = new Map();
  for (const x of arr) if (!m.has(key(x))) m.set(key(x), x);
  return [...m.values()];
}

function mergeGroup(group, year) {
  if (group.length === 1) return strip(group[0]);
  const sorted = [...group].sort((a, b) =>
    (CONF_RANK[a.confidence] ?? 3) - (CONF_RANK[b.confidence] ?? 3) ||
    (EPI_RANK[a.epistemic] ?? 3) - (EPI_RANK[b.epistemic] ?? 3) ||
    (PRECISION_RANK[a.date_precision] ?? 5) - (PRECISION_RANK[b.date_precision] ?? 5) ||
    String(b.summary).length - String(a.summary).length);
  const main = strip(sorted[0]);
  const ids = group.map((r) => r.id).sort();
  const variants = sorted.slice(1)
    .filter((r) => jaccard(grams(r.summary), grams(main.summary)) < 0.6 || r.date !== main.date)
    .map((r) => ({ from: r.id, date: r.date, epistemic: r.epistemic, summary: r.summary }));
  return {
    ...main,
    id: `L${year}-${createHash("sha1").update(ids.join("|")).digest("hex").slice(0, 8)}`,
    sensitivity: sorted.map((r) => r.sensitivity).sort((a, b) => SENS_RANK[b] - SENS_RANK[a])[0],
    sources: uniqBy(group.flatMap((r) => r.sources || []), (s) => s.ref),
    tags: [...new Set(group.flatMap((r) => r.tags || []))],
    people: [...new Set(group.flatMap((r) => r.people || []))],
    open_questions: [...new Set(group.flatMap((r) => r.open_questions || []))],
    metrics: uniqBy(group.flatMap((r) => r.metrics || []), (m) => `${m.name}|${m.value}|${m.unit ?? ""}`),
    merged_from: ids,
    ...(variants.length ? { variants } : {}),
  };
}

async function cmdMerge(opts) {
  const out = opts.out ?? fail("--out が必要です");
  const recs = (await readAll(opts._)).filter((r) => !r.__parseError);
  const year = opts.year ?? (recs.map((r) => dateRange(r.date)?.[0]?.slice(0, 4)).filter(Boolean).sort()[0] || "0000");
  const resolve = opts.resolve ? JSON.parse(await readFile(opts.resolve, "utf8")) : { merge: [], keep_apart: [] };
  const index = new Map(recs.map((r, i) => [r.id, i]));
  const apart = new Set((resolve.keep_apart || []).map((p) => [...p].sort().join("|")));
  const uf = new UnionFind(recs.length);
  const auto = Number(opts.auto ?? 0.8);
  let nAuto = 0;
  for (const { i, j, sim } of candidatePairs(recs, auto)) {
    if (recs[i].kind !== recs[j].kind) continue;
    if (apart.has([recs[i].id, recs[j].id].sort().join("|"))) continue;
    uf.union(i, j);
    nAuto++;
  }
  for (const ids of resolve.merge || []) {
    const idx = ids.map((id) => index.get(id) ?? fail(`resolve.json の id が見つかりません: ${id}`));
    for (let k = 1; k < idx.length; k++) uf.union(idx[0], idx[k]);
  }
  for (const [a, b] of resolve.link || []) {
    const ra = recs[index.get(a) ?? fail(`resolve.json の id が見つかりません: ${a}`)];
    const rb = recs[index.get(b) ?? fail(`resolve.json の id が見つかりません: ${b}`)];
    ra.tags = [...new Set([...(ra.tags || []), `link:${b}`])];
    rb.tags = [...new Set([...(rb.tags || []), `link:${a}`])];
  }
  const groups = new Map();
  recs.forEach((r, i) => {
    const root = uf.find(i);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(r);
  });
  const merged = [...groups.values()].map((g) => mergeGroup(g, year))
    .sort((a, b) => (dateRange(a.date)?.[0] ?? "9999").localeCompare(dateRange(b.date)?.[0] ?? "9999"));
  // 統合後の id に、元の id から辿れるよう link: タグを付け替える
  const toNew = new Map();
  for (const m of merged) for (const id of m.merged_from || [m.id]) toNew.set(id, m.id);
  for (const m of merged) {
    m.tags = (m.tags || []).map((t) => t.startsWith("link:") && toNew.has(t.slice(5)) ? `link:${toNew.get(t.slice(5))}` : t);
    if (m.decision?.supersedes && toNew.has(m.decision.supersedes)) m.decision.supersedes = toNew.get(m.decision.supersedes);
  }
  // 年表に載せる節目（AI か人が選ぶ）。源の id でも統合後の id でも指せる
  for (const id of resolve.milestone || []) {
    const m = merged.find((x) => x.id === id) ?? (toNew.has(id) ? merged.find((x) => x.id === toNew.get(id)) : null);
    if (!m) fail(`resolve.json の milestone の id が見つかりません: ${id}`);
    m.tags = [...new Set([...(m.tags || []), TIMELINE_TAG])];
  }
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, merged.map((m) => JSON.stringify(m)).join("\n") + "\n");
  console.log(JSON.stringify({ input: recs.length, output: merged.length, auto_pairs: nAuto, resolved_groups: (resolve.merge || []).length,
    links: (resolve.link || []).length, milestones: merged.filter((m) => (m.tags || []).includes(TIMELINE_TAG)).length }));
}

// ---------- coverage ----------

function monthsOf(year) {
  return Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, "0")}`);
}

function coverageMd(recs, year) {
  const months = monthsOf(year);
  const cell = new Map();
  const bySource = new Map();
  let undated = 0;
  for (const r of recs) {
    const rg = dateRange(r.date);
    const srcs = [...new Set((r.merged_from || [r.id]).map((id) => id.replace(/-\d+$/, "")))];
    if (!rg) { undated++; continue; }
    const m = rg[0].slice(0, 7);
    if (!m.startsWith(String(year))) continue;
    const k = `${m}|${r.area}`;
    cell.set(k, (cell.get(k) || 0) + 1);
    for (const s of srcs) {
      if (!bySource.has(s)) bySource.set(s, new Map());
      bySource.get(s).set(m, (bySource.get(s).get(m) || 0) + 1);
    }
  }
  const lines = [`# ${year} 年のデータの濃さ（月 × 領域）`, "",
    "数字はレコード数。**0 は「何もなかった」ではなく「材料が無い」**。空白は本人に確かめる。", "",
    `| 月 | ${AREAS.map((a) => AREA_LABEL[a]).join(" | ")} | 計 |`,
    `|---|${AREAS.map(() => "---:").join("|")}|---:|`];
  for (const m of months) {
    const row = AREAS.map((a) => cell.get(`${m}|${a}`) || 0);
    lines.push(`| ${m} | ${row.map((n) => (n ? n : "·")).join(" | ")} | ${row.reduce((x, y) => x + y, 0)} |`);
  }
  lines.push("", "## 源ごとの月別件数", "", `| 源 | ${months.map((m) => m.slice(5)).join(" | ")} |`, `|---|${months.map(() => "---:").join("|")}|`);
  for (const [s, mm] of [...bySource.entries()].sort()) {
    lines.push(`| ${s} | ${months.map((m) => mm.get(m) || "·").join(" | ")} |`);
  }
  const empty = [];
  for (const m of months) for (const a of AREAS) if (!cell.get(`${m}|${a}`)) empty.push(`${m}:${AREA_LABEL[a]}`);
  lines.push("", `日付の無いレコード: ${undated} 件`, "", `材料の無い 月×領域: ${empty.length} / ${months.length * AREAS.length}`);
  return lines.join("\n") + "\n";
}

async function cmdCoverage(opts) {
  const recs = (await readAll(opts._)).filter((r) => !r.__parseError);
  console.log(coverageMd(recs, opts.year ?? new Date().getFullYear()));
}

// ---------- render ----------

const SENS_OK = (max) => (r) => SENS_RANK[r.sensitivity] <= SENS_RANK[max];
const ymd = (r) => (r.date === "unknown" ? "日付不明" : r.date.replace(/^\d{4}-/, ""));
const refs = (r) => (r.sources || []).slice(0, 3).map((s) => (s.ref.startsWith("http") ? `[↗](${s.ref})` : `\`${s.ref}\``)).join(" ");
const line = (r, { withKind = true } = {}) =>
  `- ${ymd(r)} ${withKind ? `［${KIND_LABEL[r.kind]}］` : ""}**${r.title}**${EPI_MARK[r.epistemic]} — ${r.summary} ${refs(r)}`.trimEnd();
const byDate = (a, b) => (dateRange(a.date)?.[0] ?? "9999").localeCompare(dateRange(b.date)?.[0] ?? "9999");

function header(title, year, note) {
  return [`# ${year} ${title}`, "", `> 自動生成の下書き（tools/lifelog render）。${note ?? ""}`,
    "> （本人）= 本人の発言・記述、（推測）= AI の推測、印なし = 記録された事実。", ""];
}

async function cmdRender(opts) {
  const file = opts._[0] ?? fail("ledger ファイルを指定してください");
  const year = String(opts.year ?? fail("--year が必要です"));
  const outDir = opts.out ?? fail("--out が必要です");
  const max = opts["max-sensitivity"] ?? "private";
  const all = (await readLedger(file)).filter((r) => !r.__parseError);
  const recs = all.filter(SENS_OK(max)).map((r) => r.sensitivity === "secret" ? { ...r, summary: "（金額などを含むため源を参照）" } : r);
  const inYear = recs.filter((r) => (dateRange(r.date)?.[0] ?? "").startsWith(year));
  const undated = recs.filter((r) => !dateRange(r.date));
  await mkdir(join(outDir, "months"), { recursive: true });
  const write = (name, lines) => writeFile(join(outDir, name), lines.join("\n") + "\n");

  // 年表: resolve.json の milestone で選んだ節目。選んでいなければ節目になる種類を全部
  const MILESTONE = new Set(["event", "achievement", "decision", "failure", "memory", "value_shift"]);
  const picked = inYear.some((r) => (r.tags || []).includes(TIMELINE_TAG));
  const isMilestone = picked ? (r) => (r.tags || []).includes(TIMELINE_TAG) : (r) => MILESTONE.has(r.kind);
  const tl = header("年表", year, picked
    ? "節目として選んだものだけを並べる。すべての記録は months/ にある。"
    : "節目になる種類（出来事・成果・決定・失敗・思い出・価値観）だけを並べる。");
  for (const m of monthsOf(year)) {
    const rows = inYear.filter((r) => isMilestone(r) && dateRange(r.date)[0].startsWith(m)).sort(byDate);
    tl.push(`## ${m}`, "", ...(rows.length ? rows.map((r) => line(r)) : ["- （材料なし）"]), "");
  }
  await write("timeline.md", tl);

  // 月別
  for (const m of monthsOf(year)) {
    const rows = inYear.filter((r) => dateRange(r.date)[0].startsWith(m)).sort(byDate);
    const md = header(`${m.slice(5)}月の記録`, year, `${rows.length} 件。`);
    for (const a of AREAS) {
      const rr = rows.filter((r) => r.area === a);
      if (rr.length) md.push(`## ${AREA_LABEL[a]}`, "", ...rr.map((r) => line(r)), "");
    }
    if (!rows.length) md.push("材料なし。", "");
    await write(join("months", `${m}.md`), md);
  }

  // 目標と結果
  const linked = (r) => (r.tags || []).filter((t) => t.startsWith("link:")).map((t) => t.slice(5));
  const byId = new Map(recs.map((r) => [r.id, r]));
  const goals = inYear.filter((r) => r.kind === "goal").sort(byDate);
  const gl = header("目標と実績", year, "目標ごとに、結んだ実績（link:）を下に並べる。結べていない目標は実績の確認が要る。");
  for (const g of goals) {
    gl.push(`### ${g.title}（${ymd(g)}・状態: ${g.status ?? "不明"}）`, "", g.summary, "", refs(g), "");
    const outs = linked(g).map((id) => byId.get(id)).filter(Boolean);
    const back = inYear.filter((r) => linked(r).includes(g.id));
    const rel = uniqBy([...outs, ...back], (r) => r.id);
    gl.push(...(rel.length ? rel.map((r) => line(r)) : ["- 結んだ実績なし（要確認）"]), "");
  }
  await write("goals.md", gl);

  // 意思決定の変遷
  const decs = inYear.filter((r) => r.kind === "decision").sort(byDate);
  const dl = header("意思決定の変遷", year, "覆った決定は「← 前の決定」で辿れる。");
  for (const d of decs) {
    const x = d.decision || {};
    dl.push(`### ${ymd(d)} ${d.title}${EPI_MARK[d.epistemic]}`, "");
    if (x.question) dl.push(`- 問い: ${x.question}`);
    if (x.chosen) dl.push(`- 決めたこと: ${x.chosen}`);
    if (x.alternatives?.length) dl.push(`- 選ばなかった案: ${x.alternatives.join(" / ")}`);
    if (x.reason) dl.push(`- 理由: ${x.reason}`);
    if (x.decided_by) dl.push(`- 決めた人: ${x.decided_by}`);
    if (x.supersedes) dl.push(`- ← 前の決定: ${byId.get(x.supersedes)?.title ?? x.supersedes}（${byId.get(x.supersedes)?.date ?? "?"}）`);
    dl.push(`- 出典: ${refs(d)}`, "");
  }
  await write("decisions.md", dl);

  // 知識と学び
  const ll = header("知識と学び", year, "知識・学び・価値観の変化を領域ごとに。");
  for (const a of AREAS) {
    const rr = inYear.concat(undated).filter((r) => ["knowledge", "lesson", "value_shift"].includes(r.kind) && r.area === a).sort(byDate);
    if (rr.length) ll.push(`## ${AREA_LABEL[a]}`, "", ...rr.map((r) => line(r)), "");
  }
  await write("learnings.md", ll);

  // 未完了の候補（過去の予定・希望は、いまの意思とは限らない）
  const open = recs.filter((r) => ["todo", "plan", "idea", "goal"].includes(r.kind) && ["planned", "in_progress", "unknown"].includes(r.status)).sort(byDate);
  const tl2 = header("未完了の候補", year,
    "**過去に「やる」と書いたもの。いまもやるかは本人が決める。** 続ける → Issue、やめる → abandoned、済んでいた → 実績を結ぶ。");
  for (const k of ["todo", "plan", "goal", "idea"]) {
    const rr = open.filter((r) => r.kind === k);
    if (rr.length) tl2.push(`## ${KIND_LABEL[k]}（${rr.length}）`, "", ...rr.map((r) => `${line(r, { withKind: false })} \`${r.id}\``), "");
  }
  await write("open-items.md", tl2);

  // 空白と質問
  await write("gaps.md", [coverageMd(all, year)]);
  const qs = recs.filter((r) => (r.open_questions || []).length).sort(byDate);
  const ql = header("本人に聞くこと", year, "レコードに付いた問いの一覧。答えが出たらレコードを直す。");
  for (const r of qs) for (const q of r.open_questions) ql.push(`- [ ] ${q}（${ymd(r)} ${r.title} \`${r.id}\`）`);
  await write("questions.md", ql);

  console.log(JSON.stringify({ records: all.length, rendered: recs.length, in_year: inYear.length, undated: undated.length, goals: goals.length, decisions: decs.length, open: open.length, questions: qs.length }));
}

// ---------- filter ----------

async function cmdFilter(opts) {
  const max = opts["max-sensitivity"] ?? fail("--max-sensitivity を指定してください（public / private）");
  if (!SENSITIVITY.includes(max)) fail(`--max-sensitivity が不正: ${max}`);
  let recs = (await readAll(opts._)).filter((r) => !r.__parseError).filter(SENS_OK(max)).map(strip);
  if (max === "public") {
    // public でも、本文に金額・連絡先・番号らしきものがあれば出さない（public-check と同じ基準）
    const before = recs.length;
    recs = recs.filter((r) => !RISKS.some(([, test]) => test(publicView(JSON.stringify(r)))));
    if (before > recs.length) console.error(`public-check に当たる ${before - recs.length} 件を除きました`);
  }
  const hold = opts["hold-travel"];
  if (hold) {
    const [from, to] = dateRange(hold) ?? fail(`--hold-travel は YYYY-MM-DD..YYYY-MM-DD: ${hold}`);
    const KEEP = new Set(["achievement", "metric", "knowledge", "lesson", "value_shift"]);
    const before = recs.length;
    recs = recs.filter((r) => {
      if (r.area !== "travel" || KEEP.has(r.kind)) return true;
      const d = dateRange(r.date);
      return !(d && d[0] <= to && d[1] >= from);
    });
    if (before > recs.length) console.error(`${hold} にかかる旅・移動 ${before - recs.length} 件を保留しました（次に置き直すとき出る）`);
  }
  const text = recs.map((r) => JSON.stringify(r)).join("\n") + (recs.length ? "\n" : "");
  if (opts.out) {
    await mkdir(dirname(opts.out), { recursive: true });
    await writeFile(opts.out, text);
    console.error(`${recs.length} 件を ${opts.out} に書きました`);
  } else process.stdout.write(text);
}

// ---------- public-check ----------

function moneyLike(s) {
  return /([¥￥$€£]\s?\d)|(\d[\d,.]*\s?(円|万円|千円|ドル|ユーロ|EUR|USD|JPY|GEL|ラリ|レフ|BGN|lev))/i.test(s);
}

// GitHub の URL やコミット ID の数字は口座番号ではない
const publicView = (l) => l.replace(/https?:\/\/\S+/g, "").replace(/\b[0-9a-f]{7,40}\b/g, "");

const RISKS = [
  ["金額", (s) => moneyLike(s)],
  ["メールアドレス", (s) => /[\w.+-]+@[\w-]+\.[\w.]+/.test(s)],
  // 区切りがそろったものだけ（「06-15 2026年」のような日付と年の並びを電話番号と見ない）
  ["電話番号らしき数字", (s) => /\b0\d{1,4}([\s-])\d{1,4}\1\d{3,4}\b/.test(s) || /\+\d{1,3}[\s-]?\d{1,4}([\s-])\d{2,4}\1\d{3,4}\b/.test(s)],
  ["口座・カード番号らしき数字", (s) => /\b\d{7,}\b|\b\d{4}[\s-]\d{4}[\s-]\d{4}[\s-]\d{4}\b/.test(s)],
  ["private/secret のレコード", (s) => /"sensitivity"\s*:\s*"(private|secret)"/.test(s)],
];

async function cmdPublicCheck(opts) {
  if (!opts._.length) fail("検査するファイルを指定してください");
  let hits = 0;
  for (const f of opts._) {
    const lines = (await readFile(f, "utf8")).split("\n");
    lines.forEach((l, i) => {
      const s = publicView(l);
      for (const [name, test] of RISKS) {
        if (test(s)) { console.log(`${f}:${i + 1} ${name}: ${l.trim().slice(0, 120)}`); hits++; }
      }
    });
  }
  console.log(`公開前チェック: ${hits} 件`);
  if (hits) process.exitCode = 1;
}

// ---------- cite-check ----------

const CITE = /\[((?:[a-z]+(?:-[a-z0-9]+)*-\d{4})|L\d{4}-[0-9a-f]{8})\]/g;

async function cmdCiteCheck(opts) {
  if (!opts._.length) fail("確かめる文書を指定してください");
  const ledger = await readAll([opts.ledger ?? fail("--ledger を指定してください")]);
  const ids = new Set(ledger.map((r) => r.id));
  const alias = new Map();
  for (const r of ledger) for (const m of r.merged_from || []) alias.set(m, r.id);
  const pub = opts.public ? new Set((await readAll([opts.public])).map((r) => r.id)) : null;
  let bad = 0;
  for (const f of opts._) {
    let text = await readFile(f, "utf8");
    const missing = new Set(), merged = new Set(), hidden = new Set();
    for (const [, id] of text.matchAll(CITE)) {
      if (!ids.has(id)) (alias.has(id) ? merged : missing).add(id);
      else if (pub && !pub.has(id)) hidden.add(id);
    }
    for (const [label, set] of [["ledger に無い", missing], ["統合で別の id になった（引き直す）", merged], ["公開しないレコード", hidden]]) {
      if (set.size) { console.log(`${f}: ${label} ${set.size} 件: ${[...set].slice(0, 12).join(" ")}`); bad += set.size; }
    }
    if (opts.strip && pub && hidden.size) {
      text = text.replace(CITE, (m, id) => (hidden.has(id) ? "" : m));
      await writeFile(f, text);
      console.log(`${f}: 公開しないレコードの [id] を ${hidden.size} 種類外しました`);
      bad -= hidden.size;
    }
  }
  console.log(`引用の確認: ${bad} 件`);
  if (bad) process.exitCode = 1;
}

// ---------- main ----------

const commands = { validate: cmdValidate, dupes: cmdDupes, merge: cmdMerge, coverage: cmdCoverage, render: cmdRender, filter: cmdFilter, "public-check": cmdPublicCheck, "cite-check": cmdCiteCheck };
const { command, opts } = parseArgs(process.argv.slice(2));
if (!command || command === "help" || !commands[command]) {
  console.log(HELP);
  process.exit(command && command !== "help" ? 2 : 0);
}
try {
  await commands[command](opts);
} catch (err) {
  console.error(err.userError ? `error: ${err.message}` : err);
  process.exit(1);
}
