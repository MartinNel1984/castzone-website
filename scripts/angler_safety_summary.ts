// Prints a short Angler Safety / Vaal River summary as one JSON line, for the
// WhatsApp digest: weekly dam levels plus the live release figures the site shows.
//
// Usage: npx tsx scripts/angler_safety_summary.ts

import { readFileSync } from "node:fs";
import { ALL_DAMS, DATA_UPDATED } from "../src/data/waterConditions";

// Live DWS release figures; null if the file is missing or over 12 hours old.
function liveFlow(): { vaal: number; bloemhof: number; barrage: number | null } | null {
  try {
    const d = JSON.parse(readFileSync("out/vaal-live.json", "utf8"));
    if (Date.now() - new Date(d.fetchedAt).getTime() > 12 * 3_600_000) return null;
    const b = d.barrageOutflow;
    const barrage = b && Date.now() - Date.parse(`${b.time.replace(" ", "T")}+02:00`) <= 12 * 3_600_000 ? b.value : null;
    return { vaal: d.vaalDamOutflow.value, bloemhof: d.bloemhofOutflow.value, barrage };
  } catch {
    return null;
  }
}

function dam(name: string) {
  return ALL_DAMS.find((d) => d.name === name);
}

function main() {
  const vaalDam = dam("Vaal Dam");
  const bloemhofDam = dam("Bloemhof Dam");
  const gariepDam = dam("Gariep Dam");

  const flow = liveFlow();
  const worst = flow ? Math.max(flow.vaal, flow.bloemhof, flow.barrage ?? 0) : 0;
  const level = worst >= 500 ? "danger" : worst >= 100 ? "caution" : "normal";

  console.log(JSON.stringify({
    dataUpdated: DATA_UPDATED,
    level,
    flow,
    vaalPct: vaalDam?.pct ?? null,
    bloemhofPct: bloemhofDam?.pct ?? null,
    gariepPct: gariepDam?.pct ?? null,
  }));
}

main();
