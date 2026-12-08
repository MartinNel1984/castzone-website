"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import GateNoticeStaleness from "@/components/GateNoticeStaleness";
import VaalLiveReadings from "@/components/VaalLiveReadings";
import DamNews from "@/components/DamNews";
import { isFreshNotice } from "@/lib/gateNotice";
import { useNow } from "@/lib/useNow";
import {
  ALL_DAMS,
  WC_DAMS, FS_DAMS, GP_DAMS, KZN_DAMS, LP_DAMS, MP_DAMS, NW_DAMS, EC_DAMS, NC_DAMS,
  GATE_NOTICES,
  GATE_STATUS,
  DATA_UPDATED,
  NATIONAL_AVG,
  damSlug,
  type DamLevel,
} from "@/data/waterConditions";

// Every dam grouped by province, always rendered as plain links (not gated
// behind the interactive province-tab state below) so every dam page has a
// real crawlable internal link from this hub — otherwise only the active
// tab's dams ever appear in the page's HTML.
const ALL_PROVINCE_DAMS = [
  { label: "Western Cape",  dams: WC_DAMS },
  { label: "Free State",    dams: FS_DAMS },
  { label: "North West",    dams: NW_DAMS },
  { label: "Gauteng",       dams: GP_DAMS },
  { label: "Mpumalanga",    dams: MP_DAMS },
  { label: "Limpopo",       dams: LP_DAMS },
  { label: "KwaZulu-Natal", dams: KZN_DAMS },
  { label: "Eastern Cape",  dams: EC_DAMS },
  { label: "Northern Cape", dams: NC_DAMS },
];

// ─── helpers ──────────────────────────────────────────────────────────────

function levelTextClass(pct: number) {
  if (pct > 100) return "text-purple-400";
  if (pct >= 80)  return "text-green-400";
  if (pct >= 60)  return "text-amber-400";
  if (pct >= 30)  return "text-orange-400";
  return "text-red-400";
}

function levelBarColor(pct: number) {
  if (pct > 100) return "#a855f7";
  if (pct >= 80)  return "#22c55e";
  if (pct >= 60)  return "#f59e0b";
  if (pct >= 30)  return "#f97316";
  return "#ef4444";
}

function deltaLabel(now: number, prev: number) {
  const d = +(now - prev).toFixed(1);
  if (Math.abs(d) < 0.05) return <span className="text-storm-text text-xs">—</span>;
  return d > 0
    ? <span className="text-green-400 text-xs font-body">▲ {Math.abs(d)}%</span>
    : <span className="text-red-400 text-xs font-body">▼ {Math.abs(d)}%</span>;
}

function provinceSummary(dams: DamLevel[]) {
  const totalFSC = dams.reduce((a, d) => a + d.fsc, 0);
  const weightedPct = dams.reduce((a, d) => a + d.fsc * d.pct, 0) / totalFSC;
  const above80 = dams.filter((d) => d.pct >= 80).length;
  const below50 = dams.filter((d) => d.pct < 50).length;
  return { totalFSC, weightedPct, above80, below50 };
}

const PROVINCES = [
  { key: "wc",  label: "Western Cape",  short: "W Cape",  dams: WC_DAMS },
  { key: "fs",  label: "Free State",    short: "Free St", dams: FS_DAMS },
  { key: "nw",  label: "North West",    short: "NW",      dams: NW_DAMS },
  { key: "gp",  label: "Gauteng",       short: "GP",      dams: GP_DAMS },
  { key: "mp",  label: "Mpumalanga",    short: "MP",      dams: MP_DAMS },
  { key: "lp",  label: "Limpopo",       short: "LP",      dams: LP_DAMS },
  { key: "kzn", label: "KwaZulu-Natal", short: "KZN",     dams: KZN_DAMS },
  { key: "ec",  label: "Eastern Cape",  short: "E Cape",  dams: EC_DAMS },
  { key: "nc",  label: "N Cape",        short: "N Cape",  dams: NC_DAMS },
];

type SortKey = "name" | "pct" | "fsc";

function SortTh({ col, label, sortKey, sortAsc, onSort }: {
  col: SortKey; label: string; sortKey: SortKey; sortAsc: boolean; onSort: (k: SortKey) => void;
}) {
  const active = sortKey === col;
  return (
    <th
      onClick={() => onSort(col)}
      className="px-4 py-3 text-left text-xs font-mono font-semibold uppercase tracking-wider text-storm-text cursor-pointer hover:text-pale-water select-none whitespace-nowrap"
    >
      {label}{" "}
      {active ? (sortAsc ? "↑" : "↓") : <span className="opacity-30">↕</span>}
    </th>
  );
}

// ─── component ────────────────────────────────────────────────────────────

export default function ConditionsContent() {
  const [province, setProvince] = useState("wc");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("fsc");
  const [sortAsc, setSortAsc] = useState(false);
  const [showAllNotices, setShowAllNotices] = useState(false);

  const activeDams = PROVINCES.find((p) => p.key === province)?.dams ?? WC_DAMS;

  const displayedDams = useMemo(() => {
    let list = activeDams.filter(
      (d) =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.river.toLowerCase().includes(search.toLowerCase())
    );
    list = [...list].sort((a, b) => {
      let diff = 0;
      if (sortKey === "name") diff = a.name.localeCompare(b.name);
      if (sortKey === "pct")  diff = a.pct - b.pct;
      if (sortKey === "fsc")  diff = a.fsc - b.fsc;
      return sortAsc ? diff : -diff;
    });
    return list;
  }, [activeDams, search, sortKey, sortAsc]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc((a) => !a);
    else { setSortKey(key); setSortAsc(false); }
  }

  const summary = provinceSummary(displayedDams.length === activeDams.length ? activeDams : displayedDams);
  const now = useNow();
  const hasFreshNotice = GATE_NOTICES.some((n) => isFreshNotice(n.date, now));
  const visibleNotices = showAllNotices ? GATE_NOTICES : GATE_NOTICES.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* ── Page header ── */}
      <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
        <div>
          <h1 className="text-5xl font-heading font-semibold text-bone-white ">
            Water Conditions
          </h1>
          <p className="text-cast-orange-text font-heading font-semibold text-sm mt-1">
            Live dam levels &amp; Vaal system gate alerts
          </p>
        </div>
        <div className="text-xs font-body text-storm-text bg-deep-water-light border border-surface-teal rounded px-3 py-2 self-start mt-1">
          DWS data updated <span className="text-pale-water font-medium">{DATA_UPDATED}</span>
          <span className="mx-2">·</span>
          Updated <span className="text-pale-water font-medium">every Monday</span>
        </div>
      </div>

      {/* ── National stats strip ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "National Average",  value: `${NATIONAL_AVG}%`,         sub: `${ALL_DAMS.length} dams · 9 provinces`,     cls: "text-cast-orange-text" },
          { label: "Total Capacity",    value: `${Math.round(ALL_DAMS.reduce((a,d)=>a+d.fsc,0)).toLocaleString()} Mm³`, sub: "combined full storage",  cls: "text-pale-water" },
          { label: "Dams Above 80%",    value: `${ALL_DAMS.filter(d=>d.pct>=80).length}`,                                sub: `of ${ALL_DAMS.length} monitored`, cls: "text-green-400" },
          { label: "Vaal Dam Level",    value: `${ALL_DAMS.find((d) => d.name === "Vaal Dam")?.pct ?? "—"}%`, sub: "full, DWS weekly figure",   cls: "text-green-400" },
        ].map((s) => (
          <div key={s.label} className="bg-deep-water-light border border-surface-teal rounded-lg p-4">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-storm-text mb-1">{s.label}</div>
            <div className={`text-2xl font-heading font-bold ${s.cls}`}>{s.value}</div>
            <div className="text-xs font-body text-storm-text mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-6"><VaalLiveReadings /></div>

      <DamNews />

      {/* ── Vaal River safety guide (rules of thumb, no hardcoded flows) ── */}
      <div className="border border-red-900/50 rounded-lg p-5 bg-red-900/10 mb-6">
        <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-red-400 mb-3">Angler safety on the Vaal River</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm font-body text-pale-water">
          <li><span className="font-semibold text-bone-white">Below 100 m³/s:</span> normal conditions, generally fine for bank fishing.</li>
          <li><span className="font-semibold text-amber-300">100–500 m³/s:</span> stronger current. Stay back from the edge and avoid wading.</li>
          <li><span className="font-semibold text-red-300">Above 500 m³/s:</span> stay off the banks. Water rises fast and the current is dangerous.</li>
          <li><span className="font-semibold text-bone-white">Releases travel downstream:</span> Parys feels Vaal Dam gate changes within 24–48 hours, Bloemhof releases reach the lower river in 3–5 days.</li>
        </ul>
      </div>


      <GateNoticeStaleness latestDate={GATE_NOTICES.find((n) => n.latest)?.date ?? ""} status={GATE_STATUS} />

      {/* ── Province Tabs + Dam Table ── */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
          <h2 className="text-xl font-heading font-semibold text-bone-white ">
            Dam Levels — {PROVINCES.find((p) => p.key === province)?.label ?? ""}
          </h2>
          <div className="flex bg-deep-water-light border border-surface-teal rounded-lg p-1 gap-1 overflow-x-auto max-w-full">
            {PROVINCES.map((p) => (
              <button
                key={p.key}
                onClick={() => { setProvince(p.key); setSearch(""); }}
                className={`px-3 py-1.5 rounded text-xs font-mono font-semibold uppercase tracking-wider transition-colors whitespace-nowrap flex-shrink-0 ${
                  province === p.key
                    ? "bg-cast-orange-deep text-white"
                    : "text-pale-water hover:text-bone-white"
                }`}
              >
                {p.short}
              </button>
            ))}
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
          {[
            { label: "Weighted avg",    value: `${summary.weightedPct.toFixed(1)}%`,      cls: levelTextClass(summary.weightedPct) },
            { label: "Total FSC",       value: `${summary.totalFSC.toFixed(0)} Mm³`,      cls: "text-pale-water" },
            { label: "Dams shown",      value: `${displayedDams.length}`,                 cls: "text-pale-water" },
            { label: "Above 80%",       value: `${summary.above80}`,                      cls: "text-green-400" },
            { label: "Below 50%",       value: `${summary.below50}`,                      cls: summary.below50 > 0 ? "text-red-400" : "text-storm-text" },
          ].map((s) => (
            <div key={s.label} className="bg-deep-water-light border border-surface-teal rounded p-2.5 text-center">
              <div className="text-xs font-body text-storm-text">{s.label}</div>
              <div className={`text-lg font-heading font-bold ${s.cls}`}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Level legend */}
        <div className="flex flex-wrap gap-3 mb-3 text-xs font-body">
          {[
            { label: "Overflow >100%", cls: "bg-purple-900/40 border-purple-600 text-purple-300" },
            { label: "Full 80–100%",   cls: "bg-green-900/40 border-green-700 text-green-300" },
            { label: "Good 60–80%",    cls: "bg-amber-900/40 border-amber-600 text-amber-300" },
            { label: "Low 30–60%",     cls: "bg-orange-900/40 border-orange-600 text-orange-300" },
            { label: "Critical <30%",  cls: "bg-red-900/40 border-red-700 text-red-300" },
          ].map((l) => (
            <span key={l.label} className={`border rounded px-2 py-0.5 ${l.cls}`}>{l.label}</span>
          ))}
        </div>

        {/* Search + sort controls */}
        <div className="flex gap-2 mb-3 flex-wrap">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dam or river…"
            className="bg-deep-water-light border border-surface-teal rounded px-3 py-2 text-sm font-body text-bone-white placeholder-storm focus:outline-none focus:border-cast-orange w-52"
          />
          <div className="flex gap-1">
            {(["fsc", "pct", "name"] as SortKey[]).map((k) => (
              <button
                key={k}
                onClick={() => toggleSort(k)}
                className={`px-3 py-2 rounded text-xs font-mono font-semibold uppercase tracking-wider border transition-colors ${
                  sortKey === k
                    ? "bg-cast-orange-deep border-cast-orange text-white"
                    : "border-surface-teal text-pale-water hover:border-cast-orange"
                }`}
              >
                {k === "fsc" ? "Size" : k === "pct" ? "% Full" : "A–Z"}
                {sortKey === k && (sortAsc ? " ↑" : " ↓")}
              </button>
            ))}
          </div>
        </div>

        {/* Dam table */}
        <div className="rounded-lg border border-surface-teal overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="bg-deep-water border-b border-surface-teal">
                  <SortTh col="name" label="Dam"        sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} />
                  <th className="px-4 py-3 text-left text-xs font-mono font-semibold uppercase tracking-wider text-storm-text">River</th>
                  <SortTh col="fsc"  label="FSC (Mm³)" sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} />
                  <SortTh col="pct"  label="This Week"  sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort} />
                  <th className="px-4 py-3 text-left text-xs font-mono font-semibold uppercase tracking-wider text-storm-text">Last Wk</th>
                  <th className="px-4 py-3 text-left text-xs font-mono font-semibold uppercase tracking-wider text-storm-text">Last Yr</th>
                  <th className="px-4 py-3 text-left text-xs font-mono font-semibold uppercase tracking-wider text-storm-text">vs Last Yr</th>
                </tr>
              </thead>
              <tbody>
                {displayedDams.map((dam) => (
                  <tr
                    key={dam.name}
                    className="border-b border-surface-teal/50 hover:bg-surface-teal/10 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/conditions/${damSlug(dam.name)}`}
                        className="font-heading font-bold text-bone-white hover:text-cast-orange-text transition-colors text-sm"
                      >
                        {dam.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-xs font-body text-storm-text">{dam.river}</td>
                    <td className="px-4 py-3 text-sm font-body text-pale-water">{dam.fsc.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {/* bar */}
                        <div className="w-16 h-2 rounded-full bg-surface-teal/30 overflow-hidden flex-shrink-0">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.min(dam.pct, 100)}%`,
                              backgroundColor: levelBarColor(dam.pct),
                            }}
                          />
                        </div>
                        <span className={`text-sm font-heading font-bold whitespace-nowrap ${levelTextClass(dam.pct)}`}>
                          {dam.pct}%
                          {dam.pct > 100 && (
                            <span className="ml-1 text-xs border border-purple-600 text-purple-300 rounded px-1 py-0.5 font-body">OVF</span>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-body text-storm-text">{dam.lastWeek}%</td>
                    <td className="px-4 py-3 text-sm font-body text-storm-text">{dam.lastYear}%</td>
                    <td className="px-4 py-3">{deltaLabel(dam.pct, dam.lastYear)}</td>
                  </tr>
                ))}
                {displayedDams.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-storm-text font-body text-sm">
                      No dams match &ldquo;{search}&rdquo;
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-xs font-body text-storm-text mt-2">
          Dam name links to venue page · FSC = Full Storage Capacity · Source: DWS Weekly State of Dams
        </p>
      </div>

      {/* ── Gate Notices History ── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h2 className="text-xl font-heading font-semibold text-bone-white ">Gate Notice History</h2>
        </div>

        {!hasFreshNotice && GATE_NOTICES[0] && (
          <p className="text-sm font-body text-storm-text mb-3">
            Past DWS notices, the last one dated {GATE_NOTICES[0].date}. These are history, not current conditions.
          </p>
        )}

        <div className="border border-surface-teal rounded-lg overflow-hidden">
          {visibleNotices.map((notice, i) => (
            <div
              key={i}
              className={`px-4 py-3 border-b border-surface-teal/50 last:border-0 ${
                notice.latest && isFreshNotice(notice.date, now) ? "bg-amber-900/10 border-l-2 border-l-amber-500" : ""
              }`}
            >
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs font-body text-storm-text">{notice.date}</span>
                <span className={`text-xs font-mono font-semibold uppercase tracking-wider border rounded px-2 py-0.5 ${
                  notice.dam === "vaal"
                    ? "bg-green-900/30 border-green-700 text-green-300"
                    : notice.dam === "barrage"
                    ? "bg-purple-900/30 border-purple-700 text-purple-300"
                    : "bg-amber-900/30 border-amber-600 text-amber-300"
                }`}>
                  {notice.dam === "bloemhof" ? "Bloemhof" : notice.dam === "barrage" ? "Barrage" : "Vaal Dam"}
                </span>
                {notice.latest && isFreshNotice(notice.date, now) && (
                  <span className="text-xs font-body text-green-400 font-medium">Latest</span>
                )}
              </div>
              <p className="text-sm font-body text-pale-water">{notice.text}</p>
            </div>
          ))}
        </div>

        {GATE_NOTICES.length > 6 && (
          <button
            onClick={() => setShowAllNotices((v) => !v)}
            className="mt-3 text-sm font-body text-cast-orange-text hover:text-bone-white transition-colors"
          >
            {showAllNotices
              ? "Show less ↑"
              : `Show all ${GATE_NOTICES.length} notices ↓`}
          </button>
        )}
      </div>

      {/* ── Browse all dams ── */}
      <div className="border-t border-surface-teal pt-6 mb-6">
        <h2 className="text-sm font-mono font-semibold uppercase tracking-wider text-storm-text mb-4">
          Browse all {ALL_DAMS.length} dams by province
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
          {ALL_PROVINCE_DAMS.map((p) => (
            <div key={p.label}>
              <h3 className="text-xs font-heading font-semibold text-cast-orange-text mb-2">
                {p.label} ({p.dams.length})
              </h3>
              <ul className="flex flex-wrap gap-x-3 gap-y-1">
                {p.dams.map((d) => (
                  <li key={d.name}>
                    <Link
                      href={`/conditions/${damSlug(d.name)}`}
                      className="text-xs font-body text-pale-water hover:text-bone-white underline decoration-surface-teal underline-offset-2"
                    >
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Footer note ── */}
      <div className="border-t border-surface-teal pt-5 text-xs font-body text-storm-text space-y-1">
        <p>Data sourced from <a href="https://www.dws.gov.za/hydrology/" target="_blank" rel="noopener noreferrer" className="text-cast-orange-text hover:text-bone-white">DWS Hydrological Services</a>; dam news headlines from SAnews. Dam levels updated weekly every Monday. CastZone does not warrant the accuracy of DWS data — always exercise caution near water.</p>
      </div>

    </div>
  );
}