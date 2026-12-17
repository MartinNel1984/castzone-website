import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "CastZone is the modern South African fishing community — built mobile-first for bass, saltwater and specimen anglers.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-5xl font-heading font-semibold text-bone-white mb-2">About CastZone</h1>
      <p className="text-cast-orange-text font-heading font-semibold text-sm mb-10">
        Where South Africa Fishes
      </p>

      <div className="space-y-10 font-body text-pale-water leading-relaxed">

        <section>
          <h2 className="text-2xl font-heading font-semibold text-bone-white mb-4">Our Story</h2>
          <p className="mb-4">
            South Africa has over 1.3 million recreational anglers. We fish dams at dawn, chase bass in Gauteng, cast into the surf from the Eastern Cape, and haul carp from the banks of the Vaal. We&apos;re one of the most passionate angling nations on earth.
          </p>
          <p>
            Yet for years, the online spaces that were supposed to connect us have been falling apart. Forums built in the early 2000s went quiet. The ones that survived became outdated, hard to use on a phone, and impossible to find anything on. Anglers migrated to Facebook groups — dozens of them, fragmented and hard to search.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-semibold text-bone-white mb-4">What CastZone Is</h2>
          <p className="mb-4">
            CastZone is the modern South African fishing community. Built mobile-first, designed for the way anglers actually use the internet — on a phone, at the water, in the bakkie on the way to the dam.
          </p>
          <p className="mb-4">We cover the three biggest disciplines in South African angling:</p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Bass Fishing</strong> — tackle, techniques, tournaments, dams and reports</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Saltwater</strong> — shore, offshore, lure, kayak and ski-boat</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Specimen & Carp</strong> — rigs, bait, European-style specimen fishing</span></li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-semibold text-bone-white mb-4">What&apos;s Live</h2>
          <p className="mb-4">CastZone is already packed with features built for SA anglers:</p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Forum</strong> — bass, saltwater, specimen and general angling — all in one place</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Tackle Box</strong> — buy and sell fishing gear directly with other SA anglers (opening soon)</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">The Map</strong> — 294 SA dams and venues across all 9 provinces, with species, permits and GPS</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Water Conditions</strong> — live DWS dam levels for ~217 dams, Vaal system gate alerts updated daily</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Trophy Room</strong> — log your catches, track personal bests, compete on the leaderboard</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Tournaments</strong> — the SA angling calendar: bass, saltwater, specimen, fly fishing</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Best Bite Times</strong> — solunar forecast and 7-day outlook for any venue</span></li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-semibold text-bone-white mb-4">What&apos;s Coming</h2>
          <p className="mb-4">We&apos;re building CastZone for the long haul. On the roadmap:</p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Sponsored brand zones</strong> — dedicated spaces for SA tackle brands to reach their people</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Featured Tackle Box listings</strong> — paid promotion for retailers and serious sellers</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span><strong className="text-bone-white">Premium membership</strong> — perks for the most active community members</span></li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-semibold text-bone-white mb-4">Our Values</h2>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span>Anglers first — every feature we build is for the community, not the advertiser</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span>South African — built here, for here, by people who fish here</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span>Respect the sport — conservation, ethics and fair play matter</span></li>
            <li className="flex items-start gap-2"><span className="text-cast-orange-text mt-1">›</span><span>No gatekeeping — beginners are as welcome as old hands</span></li>
          </ul>
        </section>

        <div className="border-t border-surface-teal pt-8 flex flex-wrap gap-4">
          <Link href="/register" className="bg-cast-orange-deep hover:bg-cast-orange-hover text-white font-mono font-semibold uppercase tracking-wider px-6 py-3 rounded transition-colors">
            Join the Community
          </Link>
          <Link href="/contact" className="border border-surface-teal hover:border-pale-water text-pale-water hover:text-bone-white font-heading font-semibold px-6 py-3 rounded transition-colors">
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
