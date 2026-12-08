"use client";

import { useEffect, useState } from "react";

type Story = { title: string; url: string; date: string };

// Headlines only, from SAnews (government news agency). Written by
// scripts/update_dam_news.py into out/dam-news.json, so no rebuild is needed.
// CastZone deliberately does not turn a story into its own gate status.
export default function DamNews() {
  const [stories, setStories] = useState<Story[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/dam-news.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { fetchedAt: string; stories: Story[] }) => {
        // A feed that stopped updating is hidden rather than shown as current.
        const ageH = (Date.now() - new Date(d.fetchedAt).getTime()) / 3_600_000;
        if (!cancelled && ageH <= 48) setStories(d.stories);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!stories?.length) return null;

  return (
    <div className="border border-surface-teal bg-deep-water-light rounded-lg p-5 mb-5">
      <p className="font-mono uppercase tracking-wider text-xs mb-3 text-pale-water">Latest dam news</p>
      <ul className="divide-y divide-surface-teal/50">
        {stories.map((s) => (
          <li key={s.url} className="py-2 first:pt-0">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="block text-sm font-body text-bone-white hover:text-cast-orange-text transition-colors">
              {s.title}
            </a>
            <p className="text-storm-text text-xs mt-1 font-mono">
              {new Date(s.date).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })} · SAnews
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs font-body text-storm-text">
        News reports, not live gate status. Gates may have changed since a story was published.
      </p>
    </div>
  );
}
