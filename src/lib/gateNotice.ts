// Written DWS gate notices only count as current for a week. Older ones are history.
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
export const NOTICE_FRESH_DAYS = 7;

/** Reads both "4 Sep 2026" and "19 May 2026" / "4 September 2026". */
export function noticeTime(date: string): number | null {
  const m = date.match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/);
  if (!m) return null;
  const month = MONTHS.indexOf(m[2].toLowerCase());
  return month < 0 ? null : new Date(Number(m[3]), month, Number(m[1])).getTime();
}

export function isFreshNotice(date: string, now: number): boolean {
  const t = noticeTime(date);
  return t !== null && now > 0 && now - t < (NOTICE_FRESH_DAYS + 1) * 86_400_000;
}
