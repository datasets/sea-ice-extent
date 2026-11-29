// Download the NSIDC Sea Ice Index, Version 4 (G02135) CSV files and the pages
// that document its terms into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+; the system `unzip`)
//
// From https://noaadata.apps.nsidc.org/NOAA/G02135/ (public HTTPS folder, no key):
//   {N,S}_seaice_extent_daily_v4.0.csv   daily extent, 26 Oct 1978 to the latest day
//   {N,S}_MM_extent_v4.0.csv (24 files)  monthly mean extent and area, one file per month
//   Sea_Ice_Index_Min_Max_Rankings_G02135_v4.0.xlsx  NSIDC's own table of annual
//       5-day minima and maxima, used only as a cross-check; its NH and SH
//       "Annual-5-Day-Extent" sheets are extracted to nsidc-rankings-{nh,sh}-5day.csv
// Documentation (kept from the archived copy if a page refuses the request):
//   nsidc-g02135-v4.html               dataset landing page (citation, "condition of use")
//   nsidc-data-use-and-copyright.html  NSIDC's data use and copyright page
//   nsidc-g02135-v4-metadata-dif.xml   NSIDC's metadata record (Use_Constraints)
//   nsidc-g02135-v4-userguide.pdf      user guide (method, gaps, sensors)
//
// NSIDC updates the daily files every day. Writes archive/sources.json (URL, bytes,
// sha256, Last-Modified, retrieval date). Requests carry an identified User-Agent
// with a project contact; no personal details are sent.

import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const BASE = "https://noaadata.apps.nsidc.org/NOAA/G02135";
const RANKINGS = "Sea_Ice_Index_Min_Max_Rankings_G02135_v4.0.xlsx";

const DATA = [];
for (const [h, dir] of [["N", "north"], ["S", "south"]]) {
  DATA.push({ name: `${h}_seaice_extent_daily_v4.0.csv`, url: `${BASE}/${dir}/daily/data/${h}_seaice_extent_daily_v4.0.csv`, minBytes: 1_000_000, head: "Year, Month, Day,     Extent,    Missing, Source Data" });
  for (let m = 1; m <= 12; m++) {
    const mm = String(m).padStart(2, "0");
    DATA.push({ name: `${h}_${mm}_extent_v4.0.csv`, url: `${BASE}/${dir}/monthly/data/${h}_${mm}_extent_v4.0.csv`, minBytes: 1_000, head: "year, mo,source_dataset, region, extent,   area" });
  }
}
DATA.push({ name: RANKINGS, url: `${BASE}/seaice_analysis/${RANKINGS}`, minBytes: 20_000 });
const DOCS = [
  { name: "nsidc-g02135-v4.html", url: "https://nsidc.org/data/g02135/versions/4" },
  { name: "nsidc-data-use-and-copyright.html", url: "https://nsidc.org/about/data-use-and-copyright" },
  { name: "nsidc-g02135-v4-metadata-dif.xml", url: "https://nsidc.org/api/dataset/metadata/v2/oai?verb=GetRecord&metadataPrefix=dif&identifier=G02135.004" },
  { name: "nsidc-g02135-v4-userguide.pdf", url: "https://nsidc.org/sites/default/files/documents/user-guide/g02135-v004-userguide.pdf" },
];

const SOURCES = join(ARCHIVE, "sources.json");
const previous = existsSync(SOURCES) ? JSON.parse(readFileSync(SOURCES, "utf8")).files : [];
const out = { retrieved: new Date().toISOString().slice(0, 10), files: [] };

for (const f of [...DATA, ...DOCS]) {
  const required = DATA.includes(f);
  const res = await fetch(f.url, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    if (required) throw new Error(`${f.name}: HTTP ${res.status}`);
    const old = previous.find((p) => p.name === f.name);
    if (old) out.files.push(old);
    console.warn(`${f.name}: HTTP ${res.status}, keeping the archived copy`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (required) {
    // Fail before writing if NSIDC changed the format or served an error page.
    if (buf.length < f.minBytes) throw new Error(`${f.name}: only ${buf.length} bytes`);
    if (f.head && !buf.subarray(0, 200).toString("utf8").startsWith(f.head)) throw new Error(`${f.name}: unexpected header: ${buf.subarray(0, 80).toString("utf8")}`);
  }
  writeFileSync(join(ARCHIVE, f.name), buf);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name: f.name, url: f.url, bytes: buf.length, sha256, lastModified: res.headers.get("last-modified") });
  console.log(`${f.name}  ${buf.length} bytes  last-modified ${res.headers.get("last-modified")}`);
}
writeFileSync(SOURCES, JSON.stringify(out, null, 2) + "\n");

// --- Rankings workbook: NH and SH annual 5-day sheets -> CSV ----------------------
const xlsx = join(ARCHIVE, RANKINGS);
const unzip = (part) => execFileSync("unzip", ["-p", xlsx, part], { encoding: "utf8", maxBuffer: 1 << 24 });
const workbook = unzip("xl/workbook.xml");
const rels = unzip("xl/_rels/workbook.xml.rels");
const strings = [...unzip("xl/sharedStrings.xml").matchAll(/<si>(.*?)<\/si>/gs)].map((m) => [...m[1].matchAll(/<t[^>]*>(.*?)<\/t>/gs)].map((t) => t[1]).join(""));
for (const [h, sheetName] of [["nh", "NH-Annual-5-Day-Extent"], ["sh", "SH-Annual-5-Day-Extent"]]) {
  const s = workbook.match(new RegExp(`<sheet name="${sheetName}"[^>]*r:id="(rId\\d+)"`));
  if (!s) throw new Error(`workbook layout changed: no sheet ${sheetName}`);
  const target = rels.match(new RegExp(`Id="${s[1]}"[^>]*Target="([^"]+)"|Target="([^"]+)"[^>]*Id="${s[1]}"`));
  const sheet = unzip("xl/" + (target[1] ?? target[2]).replace(/^\/?xl\//, ""));
  const rows = [];
  for (const row of sheet.matchAll(/<row r="(\d+)"[^>]*>(.*?)<\/row>/gs)) {
    const cells = {};
    for (const c of row[2].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>(?:<f>.*?<\/f>)?(?:<v>(.*?)<\/v>)?<\/c>)/g)) {
      cells[c[1]] = / t="s"/.test(c[2]) ? strings[Number(c[3])] : (c[3] ?? "");
    }
    rows.push(["A", "B", "C", "D", "E", "F", "G"].map((k) => (cells[k] ?? "").replaceAll(",", " ")));
  }
  writeFileSync(join(ARCHIVE, `nsidc-rankings-${h}-5day.csv`), rows.map((r) => r.join(",")).join("\n") + "\n");
  console.log(`nsidc-rankings-${h}-5day.csv  ${rows.length} rows (as in the sheet, header included)`);
}
