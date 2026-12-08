#!/usr/bin/env python3
"""Vaal / Bloemhof dam headlines from SAnews's own RSS feeds.

The feeds only hold a few hours of stories, so this runs hourly and keeps each
matching story for KEEP_DAYS in out/dam-news.json (served as-is, no rebuild).
The file is only rewritten when the stories change or the last write is over
12 hours old, so an hourly run does not mean an hourly deploy.
Exit 1 and leave the file untouched if no feed can be read.
"""
import datetime, json, pathlib, re, sys, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

FEEDS = [
    "https://www.sanews.gov.za/south-africa-news-stories.xml",
    "https://www.sanews.gov.za/rss.xml",
]
OUT = pathlib.Path(__file__).resolve().parent.parent / "out" / "dam-news.json"
RELEVANT = re.compile(r"vaal dam|bloemhof|vaal river|vaal.*sluice|sluice.*vaal", re.I)
KEEP_DAYS = 45
MAX_STORIES = 4


def parse(xml: bytes) -> list:
    stories = []
    for item in ET.fromstring(xml).iter("item"):
        title = item.findtext("title", "").strip()
        link = item.findtext("link", "").strip()
        if not RELEVANT.search(title) or not link.startswith("https://www.sanews.gov.za/"):
            continue
        when = parsedate_to_datetime(item.findtext("pubDate"))
        stories.append({"title": title, "url": link, "date": when.isoformat()})
    return stories


def main() -> int:
    found, read = [], 0
    for url in FEEDS:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "CastZone/1.0 (+https://castzone.co.za)"})
            found += parse(urllib.request.urlopen(req, timeout=60).read())
            read += 1
        except Exception as e:
            print(f"[dam-news] {url} failed: {e}")
    if not read:
        return 1
    now = datetime.datetime.now(datetime.timezone.utc)
    old = json.loads(OUT.read_text()) if OUT.exists() else {"stories": [], "fetchedAt": None}
    by_url = {s["url"]: s for s in old["stories"] + found}
    cutoff = now - datetime.timedelta(days=KEEP_DAYS)
    stories = sorted(
        (s for s in by_url.values() if datetime.datetime.fromisoformat(s["date"]) > cutoff),
        key=lambda s: datetime.datetime.fromisoformat(s["date"]), reverse=True)[:MAX_STORIES]
    stale = not old["fetchedAt"] or now - datetime.datetime.fromisoformat(old["fetchedAt"]) > datetime.timedelta(hours=12)
    if stories != old["stories"] or stale:
        OUT.write_text(json.dumps({"fetchedAt": now.isoformat(timespec="seconds"), "stories": stories},
                                  indent=1, ensure_ascii=False) + "\n")
    print(f"[dam-news] ok, {len(stories)} stories")
    return 0


sys.exit(main())
