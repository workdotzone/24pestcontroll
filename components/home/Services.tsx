import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import type { PublicService } from "@/lib/data";

const TRUST_PILLARS = [
  { icon: ShieldCheck, label: "Inspection first", sub: "Recommendations based on site findings" },
  { icon: Leaf, label: "Treatment guidance", sub: "Preparation and aftercare explained" },
  { icon: Clock, label: "Appointment options", sub: "Availability confirmed when booking" },
  { icon: CheckCircle2, label: "Written service terms", sub: "Scope and applicable warranty explained" },
];

export default function Services({
  services,
  headingLevel = "h2",
  heading,
  intro,
  viewAllHref,
}: {
  services: PublicService[];
  headingLevel?: "h1" | "h2";
  heading?: React.ReactNode;
  intro?: string;
  viewAllHref?: string;
}) {
  const Heading = headingLevel;
  const [featuredService, ...otherServices] = services;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      itemScope
      itemType="https://schema.org/ItemList"
      className="relative w-full scroll-mt-28 overflow-hidden bg-[#063B00] py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#90B800]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#E1E100]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-14 grid grid-cols-1 items-end gap-8 border-b border-[#90B800]/20 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#90B800]/40 bg-[#266210]/60 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E1E100]">
              <ShieldCheck className="h-4 w-4 text-[#90B800]" aria-hidden="true" />
              <span>24 Pest Control • Residential &amp; Commercial</span>
            </div>

            <Heading
              id="services-heading"
              itemProp="name"
              className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {heading ?? (
                <>
                  Specialized{" "}
                  <span className="text-[#E1E100]">Pest Control Services</span>{" "}
                  in Mumbai
                </>
              )}
            </Heading>

            <p
              itemProp="description"
              className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              {intro ??
                "Scientific inspection, targeted gel and herbal treatments, and preventive barrier protection for apartments, villas, offices, restaurants, and housing societies."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {TRUST_PILLARS.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#90B800]/20 bg-[#266210]/35 p-4 backdrop-blur-sm"
              >
                <Icon className="mb-2 h-5 w-5 text-[#E1E100]" aria-hidden="true" />
                <p className="text-sm font-bold text-white">{label}</p>
                <p className="text-xs text-white/70">{sub}</p>
              </div>
            ))}
          </div>
        </header>

        {services.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-[#90B800]/40 bg-[#266210]/30 p-12 text-center">
            <Sparkles className="mx-auto mb-3 h-9 w-9 text-[#E1E100]" aria-hidden="true" />
            <p className="text-xl font-bold text-white">Services Coming Soon</p>
            <p className="mt-2 text-sm text-white/75">
              Active pest control services added from the admin dashboard will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {featuredService && (
              <article
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
                className="group relative overflow-hidden rounded-3xl border border-[#90B800]/35 bg-gradient-to-br from-[#266210]/70 via-[#063B00] to-[#063B00] p-4 shadow-2xl sm:p-6 lg:p-7"
              >
                <meta itemProp="position" content="1" />
                <div
                  itemProp="item"
                  itemScope
                  itemType="https://schema.org/Service"
                  className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10"
                >
                  <meta itemProp="areaServed" content="Mumbai" />
                  <Link
                    href={`/services/${featuredService.slug}`}
                    tabIndex={-1}
                    className="relative block aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#90B800]/25 bg-[#063B00] lg:col-span-6"
                  >
                    <SmartImage
                      src={featuredService.image}
                      alt={`${featuredService.title} — featured pest control treatment in Mumbai`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      loading="lazy"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#063B00]/55 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#E1E100] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#063B00] shadow-md">
                      01 • Most Requested
                    </span>
                  </Link>

                  <div className="flex flex-col justify-center px-2 pb-2 lg:col-span-6 lg:px-0 lg:pb-0">
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#90B800]">
                      Featured Treatment
                    </p>
                    <h3
                      itemProp="name"
                      className="mb-4 text-2xl font-extrabold leading-snug text-white transition-colors group-hover:text-[#E1E100] sm:text-3xl"
                    >
                      <Link
                        href={`/services/${featuredService.slug}`}
                        itemProp="url"
                        className="focus:outline-none focus-visible:underline"
                      >
                        {featuredService.title}
                      </Link>
                    </h3>
                    <p
                      itemProp="description"
                      className="mb-6 text-base leading-relaxed text-white/80"
                    >
                      {featuredService.shortDescription}
                    </p>

                    <div className="mb-7 flex flex-wrap gap-2">
                      {["Site inspection", "Treatment options explained", "Aftercare guidance"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#90B800]/30 bg-[#063B00]/80 px-3 py-1 text-xs font-semibold text-[#E1E100]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#90B800]" aria-hidden="true" />
                            {tag}
                          </span>
                        )
                      )}
                    </div>

                    <div>
                      <Link
                        href={`/services/${featuredService.slug}`}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#E1E100] px-7 py-3.5 text-sm font-extrabold text-[#063B00] shadow-lg transition-all duration-300 hover:bg-[#90B800] hover:text-[#063B00]"
                      >
                        <span>Explore {featuredService.title}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {otherServices.length > 0 && (
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {otherServices.map((service, idx) => {
                  const position = idx + 2;
                  return (
                    <li
                      key={service.id}
                      itemProp="itemListElement"
                      itemScope
                      itemType="https://schema.org/ListItem"
                      className="h-full"
                    >
                      <meta itemProp="position" content={String(position)} />
                      <article
                        itemProp="item"
                        itemScope
                        itemType="https://schema.org/Service"
                        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#90B800]/25 bg-[#266210]/30 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E1E100]/75 hover:bg-[#266210]/50"
                      >
                        <meta itemProp="areaServed" content="Mumbai" />
                        <Link
                          href={`/services/${service.slug}`}
                          tabIndex={-1}
                          className="relative block aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#90B800]/20 bg-[#063B00]"
                        >
                          <SmartImage
                            src={service.image}
                            alt={`${service.title} — professional pest control service`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                            loading="lazy"
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#063B00]/50 via-transparent to-transparent"
                          />
                          <span className="absolute left-3 top-3 rounded-full bg-[#063B00]/90 px-2.5 py-0.5 text-xs font-extrabold text-[#E1E100] backdrop-blur-sm">
                            {String(position).padStart(2, "0")}
                          </span>
                        </Link>

                        <div className="flex flex-grow flex-col justify-between px-2 pb-2 pt-5">
                          <div>
                            <h3
                              itemProp="name"
                              className="mb-2.5 text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-[#E1E100]"
                            >
                              <Link
                                href={`/services/${service.slug}`}
                                itemProp="url"
                                className="focus:outline-none focus-visible:underline"
                              >
                                {service.title}
                              </Link>
                            </h3>
                            <p
                              itemProp="description"
                              className="mb-5 line-clamp-3 text-sm leading-relaxed text-white/75"
                            >
                              {service.shortDescription}
                            </p>
                          </div>

                          <div className="flex items-center justify-between border-t border-[#90B800]/20 pt-4">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#90B800]">
                              Treatment options
                            </span>
                            <Link
                              href={`/services/${service.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E1E100] transition-colors hover:text-white"
                            >
                              <span>
                                View Details
                                <span className="sr-only"> for {service.title}</span>
                              </span>
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {viewAllHref && (
          <footer className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#90B800]/30 bg-[#266210]/50 px-6 py-7 text-center sm:flex-row sm:px-10 sm:text-left">
            <div>
              <p className="text-lg font-extrabold text-white">
                Need a custom pest inspection for your property?
              </p>
              <p className="mt-1 text-sm text-white/75">
                Compare all residential, commercial, and AMC pest control plans.
              </p>
            </div>
            <Link
              href={viewAllHref}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white bg-white px-7 py-3.5 text-sm font-extrabold text-[#063B00] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E1E100] hover:bg-[#E1E100] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>View All Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </footer>
        )}
      </div>
    </section>
  );
}