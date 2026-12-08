import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, ClipboardList, Home, MapPin } from "lucide-react";
import type { PublicService } from "@/lib/data";

//seo Audit
const steps = [
  {
    title: "Describe the issue",
    text: "Share the pest you have noticed, where activity is occurring and your locality.",
  },
  {
    title: "Arrange an inspection",
    text: "An inspection helps assess the affected areas and conditions around the property.",
  },
  {
    title: "Review the proposed work",
    text: "Discuss the treatment approach, preparation, quote and any service terms before proceeding.",
  },
  {
    title: "Follow the aftercare",
    text: "Use the instructions provided for your service and ask the team if anything is unclear.",
  },
];

export default function SeoContent({ services }: { services: PublicService[] }) {
  return (
    <section className="w-full border-t border-gray-100 bg-[#f7f9f3] py-16 md:py-24" aria-labelledby="pest-management-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-[#063B00]">
            <MapPin size={16} aria-hidden="true" /> Pest management in Mumbai and nearby areas
          </p>
          <h2 id="pest-management-heading" className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Choosing pest control for your property
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray-600">
            Pest activity can have different causes depending on the building, the affected area and the pest involved. A useful service starts by understanding those details, then explaining the proposed work and any preparation or aftercare before treatment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-[#063B00]">
              <Home size={24} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold text-gray-900">Homes and housing societies</h3>
            <p className="mt-3 leading-7 text-gray-600">
              Kitchens, bathrooms, storage areas and shared spaces can each present different pest concerns. Note where you see activity and when it occurs; those details help the team understand what to inspect and discuss suitable next steps.
            </p>
          </article>
          <article className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-[#063B00]">
              <Building2 size={24} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold text-gray-900">Workplaces and commercial properties</h3>
            <p className="mt-3 leading-7 text-gray-600">
              Offices, shops, restaurants and warehouses may need plans that account for access, operating hours and sensitive areas. Ask about the proposed scope, scheduling, documentation and any follow-up included in the service.
            </p>
          </article>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#266210]">A clear process</p>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900">Know what to expect</h3>
            <p className="mt-4 leading-7 text-gray-600">
              Before you book, share the affected area and any relevant property details. The team can then explain availability, the proposed treatment and the next steps for your service location.
            </p>
            <Link href="/service-locations" className="mt-6 inline-flex items-center gap-2 font-bold text-[#063B00] underline decoration-[#90B800] decoration-2 underline-offset-4 hover:text-[#266210]">
              Check service locations <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#063B00] text-sm font-extrabold text-[#E1E100]">
                  {index + 1}
                </span>
                <h4 className="mt-4 text-lg font-bold text-gray-900">{step.title}</h4>
                <p className="mt-2 text-sm leading-6 text-gray-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 rounded-3xl bg-[#063B00] p-7 text-white sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[#E1E100]">
                <ClipboardList size={17} aria-hidden="true" /> Services managed by our team
              </p>
              <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">Explore available pest control services</h3>
              <p className="mt-3 leading-7 text-white/80">
                Browse the services currently available from 24 Pest Control. Share where you have noticed activity so the team can discuss options for your area.
              </p>
            </div>
            <Link href="/services" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E1E100] px-5 py-3 font-extrabold text-[#063B00] transition hover:bg-[#90B800]">
              View all services <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          {services.length > 0 ? (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link href={`/services/${service.slug}`} className="group flex h-full gap-3 rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-[#90B800] hover:bg-white/10">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#90B800]" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-white group-hover:text-[#E1E100]">{service.title}</span>
                      <span className="mt-1 block line-clamp-2 text-sm leading-5 text-white/70">{service.shortDescription}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-sm text-white/75">Service information will appear here when it is published in the admin panel.</p>
          )}
        </div>
      </div>
    </section>
  );
}
