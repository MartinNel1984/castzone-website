import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CastZone collects, uses and protects your personal information under POPIA.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-5xl font-heading font-semibold text-bone-white mb-2">Privacy Policy</h1>
      <p className="text-storm-text font-body mb-10">Last updated 17 December 2026.</p>

      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Who we are</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">CastZone (castzone.co.za) is a South African fishing community website. In this policy, &quot;we&quot; means CastZone. We handle personal information in line with the Protection of Personal Information Act (POPIA).</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">What we collect</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">When you join we collect your email address, a username and a password (stored securely by our authentication provider, never in readable form). If you use the site you may also give us forum posts, catch logs and photos, tackle listings, saved venues, and venue or tournament suggestions. If you press &quot;Use my location&quot; your browser shares your position so we can show nearby conditions. We do not store it on our servers.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Why we use it</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">To run your account, show your posts and catches, send notifications you ask for, keep the community safe, and understand how the site is used so we can improve it. We do not sell your personal information.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Cookies, analytics and ads</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">We use Cloudflare Web Analytics and Google Analytics to count visits, and Google AdSense may show ads and use cookies to choose them. You can limit this in your browser settings or at google.com/settings/ads.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Who handles your data</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">Your account and content are stored with Supabase, and the site is hosted by Cloudflare. They process data for us under their own privacy terms. Posts, catches and listings you publish are visible to other visitors.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">How long we keep it</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">For as long as your account is active. If you ask us to delete your account, we remove your profile and personal details, and your posts may be removed or anonymised.</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Your rights</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">You can ask to see the information we hold about you, correct it, or have it deleted, and you can object to us using it. Email hello@castzone.co.za. If you are unhappy with our response you can complain to the Information Regulator (inforegulator.org.za).</p>
      </section>
      <section className="mb-8">
        <h2 className="text-bone-white font-heading font-semibold text-xl mb-2">Changes</h2>
        <p className="text-pale-water font-body text-sm leading-relaxed">We may update this policy as the site grows. The latest version is always on this page.</p>
      </section>
      <p className="text-storm-text font-body text-sm">
        Questions? <Link href="/contact" className="text-cast-orange-text hover:underline">Contact us</Link> or email hello@castzone.co.za.
      </p>
    </div>
  );
}
