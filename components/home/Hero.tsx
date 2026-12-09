import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import LeadForm from "@/components/forms/LeadForm";
import { Stars } from "@/components/reviews/ReviewsSection";
import type { ReviewStats } from "@/lib/data";
import { SITE } from "@/lib/site";

export default function Hero({ services, stats }: { services: { title: string; slug: string }[]; stats: ReviewStats }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#063B00] text-white">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full border-[4rem] border-[#266210]/60" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#266210]/50 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
            <MapPin size={16} className="text-[#E1E100]" aria-hidden="true" />
            Serving Mumbai, Thane &amp; Navi Mumbai
          </p>
          <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-[#E1E100]">Pest Control Services</span> in Mumbai
          </h1>
          <p id="home-summary" className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
            {SITE.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book-now" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#E1E100] px-6 py-3 font-bold text-[#063B00] shadow-lg transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Request an inspection <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="#services" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Explore services
            </Link>
          </div>

          {services.length > 0 && (
            <div className="mt-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-white/80">Popular services</p>
              <ul className="flex flex-wrap gap-2">
                {services.slice(0, 4).map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`} prefetch={false} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/90 transition hover:border-[#90B800] hover:bg-white/15">
                      <CheckCircle2 size={15} className="text-[#90B800]" aria-hidden="true" /> {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {stats.count > 0 && (
            <a href="#reviews" className="mt-7 inline-flex flex-wrap items-center gap-2 rounded-lg text-sm text-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Stars rating={stats.average} size={19} />
              <span className="font-semibold">
                {stats.average.toFixed(1)}/5 from {stats.count} published customer {stats.count === 1 ? "review" : "reviews"}
              </span>
            </a>
          )}
        </div>

        <div className="rounded-3xl bg-white p-5 text-gray-900 shadow-[0_24px_80px_rgba(0,0,0,0.25)] sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#266210]">Get started</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Request an inspection</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">Tell us what you need and our team will contact you.</p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#f0f5e5] text-[#063B00]" aria-hidden="true">
              <ArrowRight size={23} />
            </span>
          </div>
          <LeadForm services={services.map((service) => service.title)} />
        </div>
      </div>
    </section>
  );
}
