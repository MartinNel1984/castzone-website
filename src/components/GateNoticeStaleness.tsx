"use client";

import { useEffect, useState } from "react";
import type { GateStatus } from "@/data/waterConditions";
import { noticeTime, NOTICE_FRESH_DAYS } from "@/lib/gateNotice";

export default function GateNoticeStaleness({
  latestDate,
  status,
}: {
  latestDate: string;
  status?: GateStatus;
}) {
  const [daysSince, setDaysSince] = useState<number | null>(null);

  useEffect(() => {
    const parsed = noticeTime(latestDate);
    if (parsed === null) return;
    // Intentional: computed from Date.now() after mount to avoid an SSR/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDaysSince(Math.floor((Date.now() - parsed) / 86_400_000));
  }, [latestDate]);

  // Off-season: DWS has closed flood-season reporting (winter / low flow).
  // Show an accurate, reassuring note rather than an alarmist staleness warning.
  if (status?.season === "closed") {
    return (
      <div className="mt-3 mb-5 rounded border border-teal-600/40 bg-teal-900/10 px-4 py-3 text-sm font-body">
        <span className="font-bold text-teal-300">❄️ Flood-season gate reporting is closed.</span>{" "}
        DWS pauses daily Vaal gate notices over the dry winter
        {status.asOf ? ` (since ${status.asOf})` : ""}. The Vaal is on low / valve
        discharge — generally safe for bank anglers below the wall. Daily alerts
        resume with the summer rains.{" "}
        <a
          href="https://www.dws.gov.za/hydrology/Unverified"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-teal-300 hover:opacity-80"
        >
          Check DWS directly →
        </a>
      </div>
    );
  }

  // In-season: warn if the latest dated notice is getting old.
  if (daysSince === null || daysSince <= NOTICE_FRESH_DAYS) return null;

  const isRed = daysSince > 21;
  const border = isRed ? "border-red-600/50 bg-red-900/10" : "border-amber-600/50 bg-amber-900/10";
  const text   = isRed ? "text-red-400"   : "text-amber-400";
  const icon   = isRed ? "🚨" : "⚠️";

  return (
    <div className={`mt-3 mb-5 rounded border px-4 py-3 text-sm font-body ${border}`}>
      <span className={`font-bold ${text}`}>
        {icon} Our last written DWS gate notice is {daysSince} days old.
      </span>
      {" "}Do not rely on it. Go by the live flow readings and always check before fishing near the Vaal River.{" "}
      <a
        href="https://www.dws.gov.za/hydrology/Unverified"
        target="_blank"
        rel="noopener noreferrer"
        className={`underline ${text} hover:opacity-80`}
      >
        Check DWS directly →
      </a>
    </div>
  );
}
