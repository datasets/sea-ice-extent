// Build the tidy CSVs in data/ from the NSIDC Sea Ice Index files in archive/.
//   node scripts/build.mjs        (no dependencies; Node 18+)
//
//   data/daily-extent.csv     one row per hemisphere and day NSIDC publishes
//   data/monthly.csv          one row per hemisphere and month: mean extent and area
//   data/annual-extremes.csv  one row per hemisphere and year: minimum and maximum
//                             of the 5-day trailing mean of daily extent, with dates
//
// Method for the annual extremes (NSIDC's, see README): each day's extent is
// averaged with the extents of the four calendar days before it that have data
// (a 5-day trailing mean; the window holds 2-3 values in the every-other-day years
// to August 1987); a year's minimum and maximum are the lowest and highest of
// those means on the days of that calendar year that have data.
// The build fails if the result differs from NSIDC's own table (rankings workbook,
// extracted by fetch.mjs) by more than 0.001 million km² in any year from 1988 on.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const A = (f) => readFileSync(join(ROOT, "archive", f), "utf8");
const DAY = 86400000;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const HEMI = { N: "north", S: "south" };
const fail = (msg) => { throw new Error(msg); };

// --- Daily ---------------------------------------------------------------------------
const daily = { north: new Map(), south: new Map() }; // epoch ms -> { extent, missing, product }
const dailyRows = [];
for (const h of ["N", "S"]) {
  const lines = A(`${h}_seaice_extent_daily_v4.0.csv`).split("\n").slice(2).filter((l) => l.trim());
  let prev = -Infinity;
  for (const line of lines) {
    const m = line.match(/^(\d{4}),\s*(\d+),\s*(\d+),\s*([\d.]+),\s*([\d.]+),\s*(.*)$/);
    if (!m) fail(`${h} daily: unparsed line ${line.slice(0, 80)}`);
    const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    if (t <= prev) fail(`${h} daily: ${iso(t)} out of order or duplicated`);
    prev = t;
    const extent = Number(m[4]);
    const missing = Number(m[5]);
    if (!(extent > 0 && extent < 25)) fail(`${h} daily: implausible extent ${extent} on ${iso(t)}`);
    const products = [...new Set([...m[6].matchAll(/NSIDC-?0(\d{3})/gi)].map((p) => `NSIDC-0${p[1]}`))].sort();
    if (!products.length) fail(`${h} daily: no source product on ${iso(t)}`);
    const rec = { extent, missing, product: products.join(" ") };
    daily[HEMI[h]].set(t, rec);
    dailyRows.push({ t, hemisphere: HEMI[h], ...rec });
  }
}
dailyRows.sort((a, b) => a.t - b.t || a.hemisphere.localeCompare(b.hemisphere));
writeFileSync(
  join(ROOT, "data", "daily-extent.csv"),
  "date,hemisphere,extent_mkm2,missing_mkm2,source_product\n" +
    dailyRows.map((r) => [iso(r.t), r.hemisphere, r.extent.toFixed(3), r.missing.toFixed(3), r.product].join(",")).join("\n") + "\n",
);

// Gaps (more than one day between rows) after the every-other-day SMMR years.
const gaps = {};
for (const [hemi, map] of Object.entries(daily)) {
  const ts = [...map.keys()];
  gaps[hemi] = [];
  for (let i = 1; i < ts.length; i++) {
    const missingDays = Math.round((ts[i] - ts[i - 1]) / DAY) - 1;
    if (missingDays > 0 && ts[i] > Date.UTC(1987, 7, 20)) gaps[hemi].push(`${iso(ts[i - 1] + DAY)} to ${iso(ts[i] - DAY)} (${missingDays} days)`);
  }
}

// --- Monthly -------------------------------------------------------------------------
const monthlyRows = [];
for (const h of ["N", "S"]) {
  for (let mo = 1; mo <= 12; mo++) {
    const file = `${h}_${String(mo).padStart(2, "0")}_extent_v4.0.csv`;
    const lines = A(file).split("\n").slice(1).filter((l) => l.trim());
    for (const line of lines) {
      const m = line.match(/^(\d{4}),\s*(\d+),\s*("[^"]*"|[^,]*),\s*([NS]),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*$/);
      if (!m) fail(`${file}: unparsed line ${line}`);
      if (+m[2] !== mo || m[4] !== h) fail(`${file}: wrong month or region in ${line}`);
      const val = (v) => (Number(v) === -9999 ? null : Number(v));
      const extent = val(m[5]);
      const area = val(m[6]);
      const src = m[3].replace(/"/g, "").trim();
      const product = src === "-9999" ? "" : src.split(/\s*,\s*/).sort().join(" ");
      if (extent !== null && area !== null && area >= extent) fail(`${file}: area not below extent in ${line}`);
      let note = "";
      if (extent === null) note = "No value: NSIDC publishes -9999 (insufficient satellite data; data gap 3 December 1987 to 12 January 1988)";
      else if (area === null) note = "Area removed by NSIDC: the Arctic pole hole changed size when SMMR was replaced by SSM/I on 21 August 1987";
      monthlyRows.push({ year: +m[1], month: mo, hemisphere: HEMI[h], extent, area, product, note });
    }
  }
}
monthlyRows.sort((a, b) => a.year - b.year || a.month - b.month || a.hemisphere.localeCompare(b.hemisphere));
for (let i = 1; i < monthlyRows.length; i++) {
  const a = monthlyRows[i - 1], b = monthlyRows[i];
  if (a.year === b.year && a.month === b.month && a.hemisphere === b.hemisphere) fail(`monthly: duplicate ${b.year}-${b.month} ${b.hemisphere}`);
}
const f2 = (v) => (v === null ? "" : v.toFixed(2));
writeFileSync(
  join(ROOT, "data", "monthly.csv"),
  "year,month,hemisphere,extent_mkm2,area_mkm2,source_product,note\n" +
    monthlyRows.map((r) => [r.year, r.month, r.hemisphere, f2(r.extent), f2(r.area), r.product, r.note.includes(",") ? `"${r.note}"` : r.note].join(",")).join("\n") + "\n",
);

// Cross-check: from 1989 on, NSIDC's monthly mean extent should equal the mean of
// its daily extents for months with every day present (rounded to 2 decimals).
let monthChecked = 0;
const monthOff = [];
for (const r of monthlyRows) {
  if (r.year < 1989 || r.extent === null) continue;
  const map = daily[r.hemisphere];
  const n = new Date(Date.UTC(r.year, r.month, 0)).getUTCDate();
  const vals = [];
  for (let d = 1; d <= n; d++) { const v = map.get(Date.UTC(r.year, r.month - 1, d)); if (v) vals.push(v.extent); }
  if (vals.length !== n) continue;
  monthChecked++;
  const mean = vals.reduce((s, v) => s + v, 0) / n;
  if (Math.abs(mean - r.extent) > 0.0051 + 1e-9) monthOff.push(`${r.year}-${r.month} ${r.hemisphere}: monthly ${r.extent}, daily mean ${mean.toFixed(3)}`);
}

// --- Annual extremes -----------------------------------------------------------------
const lastDay = Math.min(...Object.values(daily).map((m) => Math.max(...m.keys())));
const lastYear = new Date(lastDay).getUTCFullYear();
const yearComplete = (y) => Date.UTC(y, 11, 31) <= lastDay;

function trailing5(map, t) {
  const w = [0, 1, 2, 3, 4].map((i) => map.get(t - i * DAY)).filter(Boolean).map((r) => r.extent);
  return w.reduce((s, v) => s + v, 0) / w.length;
}
const annual = { north: [], south: [] };
for (const [hemi, map] of Object.entries(daily)) {
  const ts = [...map.keys()];
  for (let y = 1979; y <= lastYear; y++) {
    let lo = null, hi = null;
    for (const t of ts) {
      if (new Date(t).getUTCFullYear() !== y) continue;
      const v = Math.round(trailing5(map, t) * 1000) / 1000;
      if (!lo || v < lo.v) lo = { v, t };
      if (!hi || v > hi.v) hi = { v, t };
    }
    annual[hemi].push({ year: y, hemisphere: hemi, complete: yearComplete(y), min: lo.v, min_date: lo.t, max: hi.v, max_date: hi.t });
  }
}

// The current, incomplete year: give an extreme only once the data run at least
// 30 days past the latest day-of-year that extreme has fallen on in any complete year.
const doy = (t) => Math.round((t - Date.UTC(new Date(t).getUTCFullYear(), 0, 1)) / DAY) + 1;
const settledNote = {};
for (const hemi of ["north", "south"]) {
  const cur = annual[hemi].find((r) => !r.complete);
  if (!cur) continue;
  for (const k of ["min", "max"]) {
    const latest = Math.max(...annual[hemi].filter((r) => r.complete).map((r) => doy(r[`${k}_date`])));
    const settled = doy(lastDay) >= latest + 30;
    settledNote[`${hemi} ${k}`] = `latest day-of-year in complete years ${latest}; data to day ${doy(lastDay)}: ${settled ? "given" : "left empty"}`;
    if (!settled) { cur[k] = null; cur[`${k}_date`] = null; }
  }
}

// Ranks: 1 = lowest, among all years with a value (competition ranking: tied values share a rank).
for (const rows of Object.values(annual)) {
  for (const k of ["min", "max"]) {
    const vals = rows.filter((r) => r[k] !== null).map((r) => r[k]);
    for (const r of rows) r[`${k}_rank`] = r[k] === null ? null : 1 + vals.filter((v) => v < r[k]).length;
  }
}

// Cross-check against NSIDC's table of annual 5-day extremes.
const checks = [];
for (const [h, hemi] of [["nh", "north"], ["sh", "south"]]) {
  const rows = A(`nsidc-rankings-${h}-5day.csv`).trim().split("\n").slice(1).map((l) => l.split(","));
  let maxDiff1988 = 0, maxDiffEarly = 0, dateDiff = 0, n = 0;
  for (const [year, min5, , minDate, max5, , maxDate] of rows) {
    const ours = annual[hemi].find((r) => r.year === +year);
    if (!ours || !ours.complete) continue;
    n++;
    const d = Math.max(Math.abs(ours.min - +min5), Math.abs(ours.max - +max5));
    if (+year >= 1988) maxDiff1988 = Math.max(maxDiff1988, d); else maxDiffEarly = Math.max(maxDiffEarly, d);
    if (+year >= 1988 && (iso(ours.min_date) !== minDate || iso(ours.max_date) !== maxDate)) dateDiff++;
  }
  if (maxDiff1988 > 0.0011) fail(`${hemi}: annual extremes differ from NSIDC's table by ${maxDiff1988.toFixed(3)} (1988 on)`);
  checks.push(`${hemi}: ${n} years compared with NSIDC's table; max difference ${maxDiff1988.toFixed(3)} from 1988, ${maxDiffEarly.toFixed(3)} in 1979-1987; ${dateDiff} differing dates from 1988`);
}

const fmt = (v) => (v === null ? "" : v.toFixed(3));
const out = [];
for (const hemi of ["north", "south"]) for (const r of annual[hemi]) out.push(r);
out.sort((a, b) => a.year - b.year || a.hemisphere.localeCompare(b.hemisphere));
writeFileSync(
  join(ROOT, "data", "annual-extremes.csv"),
  "year,hemisphere,year_complete,min_extent_mkm2,min_date,min_rank,max_extent_mkm2,max_date,max_rank\n" +
    out.map((r) => [r.year, r.hemisphere, r.complete, fmt(r.min), r.min_date ? iso(r.min_date) : "", r.min_rank ?? "", fmt(r.max), r.max_date ? iso(r.max_date) : "", r.max_rank ?? ""].join(",")).join("\n") + "\n",
);

console.log(`daily-extent.csv      ${dailyRows.length} rows; last day ${iso(lastDay)}`);
console.log(`monthly.csv           ${monthlyRows.length} rows`);
console.log(`annual-extremes.csv   ${out.length} rows (1979-${lastYear})`);
for (const c of checks) console.log(`check  ${c}`);
console.log(`check  monthly vs mean of daily extents (1989 on, full months): ${monthChecked} months, ${monthOff.length} differ by more than 0.005`);
for (const m of monthOff) console.log(`       ${m}`);
for (const [k, v] of Object.entries(settledNote)) console.log(`current year ${k}: ${v}`);
for (const [hemi, g] of Object.entries(gaps)) console.log(`gaps after 20 Aug 1987, ${hemi}: ${g.join("; ") || "none"}`);
