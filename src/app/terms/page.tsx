import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using CastZone, the South African fishing community.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-5xl font-heading font-semibold text-bone-white mb-2">Terms of Use</h1>
      <p className="text-storm-text font-body mb-10">Last updated 17 December 2026.</p>

      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Using CastZone</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">CastZone is free to read and join. By creating an account or using the site you agree to these terms and to the Community Rules. You must be 13 or older to join.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Your account</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">Keep your password private. You are responsible for what happens under your account. One account per person.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Your content</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">You keep ownership of what you post. By posting you give CastZone permission to display it on the site and in our social media posts about the community. Only post photos and text you have the right to share. We may remove content that breaks the rules or the law.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Tackle Box and Specials</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">The Tackle Box is a place for members to list gear. Deals under Specials come from third-party retailers. CastZone is not a party to any sale, does not hold stock or take payment, and is not responsible for the condition, price or delivery of anything bought or sold. Some links may earn us a small commission at no cost to you.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Fishing information and safety</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">Dam levels, Vaal River gate and flow information, solunar and weather forecasts and venue details are guides only. They can be late, incomplete or wrong. Always check current conditions with DWS or the venue, follow local rules and permit requirements, and fish at your own risk.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Our liability</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">CastZone is provided as is. To the extent the law allows, we are not liable for loss or injury arising from use of the site or from information on it.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Ending access</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">We may suspend or remove accounts that break these terms. You can stop using the site or ask us to delete your account at any time.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Changes and law</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">We may update these terms, and continued use means you accept the update. These terms are governed by the laws of South Africa.</p>
      </section>
      <p className="text-storm-text font-body text-sm">
        Questions? <Link href="/contact" className="text-cast-orange-text hover:underline">Contact us</Link> or email hello@castzone.co.za.
      </p>
    </div>
  );
}
