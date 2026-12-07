import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Home,
  Leaf,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

import { SERVICE_AREAS, areaPageFor } from "@/lib/legacy/engine";

function areaGroups() {
  return Object.entries(SERVICE_AREAS)
    .filter(([region]) => region !== "City")
    .map(([region, keys]) => {
      const links = keys
        .map((key) => areaPageFor(key))
        .filter((a): a is NonNullable<typeof a> => Boolean(a) && a!.href !== "/");
      return {
        region,
        links: links.filter((a, i) => links.findIndex((b) => b.href === a.href) === i),
      };
    })
    .filter((g) => g.links.length);
}

const TRUST_PILLARS = [
  {
    num: "01",
    icon: Leaf,
    title: "Pest-Specific Treatment Plans",
    description:
      "Every treatment is matched to the exact pest species, infestation severity, and property layout. Our technicians explain the method, safety precautions, and preparation before starting.",
  },
  {
    num: "02",
    icon: Users,
    title: "Inspection-Led Guidance",
    description:
      "We begin with a thorough site inspection to locate breeding zones, entry points, and moisture or food attractants before recommending any chemical or herbal application.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Transparent Service Terms",
    description:
      "Get clear upfront details on treatment duration, re-entry timelines, follow-up visits, and applicable service warranty terms before you confirm your booking.",
  },
  {
    num: "04",
    icon: FileText,
    title: "Written Estimates & AMC",
    description:
      "Receive a documented, itemized quote outlining the exact scope of work—whether for a one-time apartment treatment or an annual commercial maintenance contract.",
  },
];

const RESIDENTIAL_SERVICES = [
  "Cockroach Gel & Herbal Treatment",
  "Pre & Post-Construction Anti-Termite",
  "Rodent, Rat & Mouse Control",
  "Complete Bed Bugs Eradication",
  "Mosquito Thermal & Cold Fogging",
  "Wood Borer & Furniture Injection",
];

const COMMERCIAL_SECTORS = [
  "Hospitals, Clinics & Healthcare",
  "Food Processing & Cloud Kitchens",
  "Schools, Colleges & Institutes",
  "Shopping Malls & Multiplexes",
  "Corporate & Government Offices",
  "Hotels, Cafes & Fine-Dine Restaurants",
];

export default function AboutSection() {
  const groups = areaGroups();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      itemScope
      itemType="https://schema.org/HomeAndConstructionBusiness"
      className="relative w-full overflow-hidden bg-[#f7faf2] py-20 md:py-28"
    >
      <meta itemProp="name" content="24 Pest Control" />
      <meta itemProp="areaServed" content="Mumbai, Thane, Navi Mumbai, Pune" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#90B800]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-96 w-96 rounded-full bg-[#E1E100]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#90B800]/40 bg-[#063B00] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E1E100]">
              <ShieldCheck className="h-4 w-4 text-[#90B800]" aria-hidden="true" />
              <span>Trusted Pest Control Company in Mumbai</span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight text-[#063B00] sm:text-4xl lg:text-5xl"
            >
              Why Choose{" "}
              <span className="bg-gradient-to-r from-[#266210] to-[#90B800] bg-clip-text text-transparent">
                24 Pest Control
              </span>{" "}
              for Your Home &amp; Business
            </h2>

            <p
              itemProp="description"
              className="mt-5 max-w-3xl text-base leading-relaxed text-[#063B00]/80 sm:text-lg"
            >
              <strong>24 Pest Control</strong> delivers reliable, odourless, and inspection-backed
              pest management across <strong>Mumbai, Thane, Navi Mumbai, and Pune</strong>. From
              residential flats and housing societies to high-compliance commercial kitchens and
              offices, every treatment is engineered for long-term elimination and occupant safety.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-[#063B00] p-6 text-white shadow-xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1E100] text-[#063B00]">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#90B800]">
                    Service Standard
                  </p>
                  <p className="text-base font-extrabold text-white">
                    Inspection-First Approach
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/75">
                Clear preparation guidelines, safe application protocols, and documented aftercare
                with every residential and commercial visit.
              </p>
            </div>
          </div>
        </header>

        <div className="mb-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map(({ num, icon: Icon, title, description }) => (
            <article
              key={num}
              className="group relative flex flex-col rounded-3xl border border-[#266210]/15 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#90B800] hover:shadow-[0_20px_40px_-15px_rgba(6,59,0,0.15)]"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#063B00] text-[#E1E100] transition-colors duration-300 group-hover:bg-[#266210]">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <span className="text-2xl font-black text-[#90B800]/35 transition-colors group-hover:text-[#90B800]">
                  {num}
                </span>
              </div>
              <h3 className="mb-3 text-lg font-extrabold text-[#063B00]">{title}</h3>
              <p className="text-sm leading-relaxed text-[#063B00]/75">{description}</p>
            </article>
          ))}
        </div>

        <div className="mb-24 space-y-10">
          <article className="overflow-hidden rounded-[2rem] border border-[#266210]/15 bg-white shadow-lg">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#063B00]/10 lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[440px]">
                <Image
                  src="/residentialpest.webp"
                  alt="Residential pest control treatment for homes and apartments in Mumbai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#063B00]/65 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#063B00]/90 px-4 py-2 text-xs font-bold text-[#E1E100] backdrop-blur-sm">
                  <Home className="h-4 w-4 text-[#90B800]" aria-hidden="true" />
                  <span>Apartments, Villas &amp; Societies</span>
                </div>
              </div>

              <div className="p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#266210]">
                  Home Protection Plans
                </p>
                <h3 className="mb-4 text-2xl font-extrabold leading-tight text-[#063B00] sm:text-3xl lg:text-4xl">
                  Residential{" "}
                  <span className="text-[#266210]">Pest Control</span> in Mumbai
                </h3>
                <p className="mb-8 text-base leading-relaxed text-[#063B00]/75">
                  Protect your family, kitchen, and wooden furniture with odourless, targeted home
                  pest control. Our technicians guide you on simple pre-treatment steps and
                  post-service hygiene so your home stays pest-free without disrupting daily life.
                </p>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {RESIDENTIAL_SERVICES.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-[#266210]/10 bg-[#f7faf2] px-3.5 py-2.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#266210]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-bold text-[#063B00]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-[2rem] border border-[#90B800]/30 bg-[#063B00] text-white shadow-2xl">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="order-2 p-8 sm:p-10 lg:order-1 lg:col-span-6 lg:p-12">
                <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#90B800]">
                  Enterprise &amp; Audit-Ready AMC
                </p>
                <h3 className="mb-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Commercial{" "}
                  <span className="text-[#E1E100]">Pest Management</span>
                </h3>
                <p className="mb-8 text-base leading-relaxed text-white/80">
                  Safeguard your brand reputation, hygiene audits, and daily operations. We offer
                  discreet after-hours service, scheduled Annual Maintenance Contracts (AMC), and
                  service documentation tailored for commercial properties.
                </p>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {COMMERCIAL_SECTORS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-[#90B800]/25 bg-[#266210]/45 px-3.5 py-2.5"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#E1E100]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative order-1 aspect-[16/11] w-full overflow-hidden bg-[#266210]/40 lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[440px]">
                <Image
                  src="/commercialpest.webp"
                  alt="Commercial pest control AMC packages for offices, hotels, and warehouses in Mumbai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#063B00]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-2xl border border-[#90B800]/40 bg-[#063B00]/90 px-4 py-3 backdrop-blur-md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1E100] text-[#063B00]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#90B800]">
                      Scheduled Contracts
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      Custom Commercial AMC
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <nav
          aria-labelledby="areas-heading"
          className="relative overflow-hidden rounded-[2rem] border border-[#90B800]/30 bg-[#063B00] p-8 text-white shadow-2xl sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#90B800]/20 blur-3xl"
          />

          <div className="relative mb-10 flex flex-col items-start justify-between gap-6 border-b border-[#90B800]/20 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#266210] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E1E100]">
                <MapPin className="h-3.5 w-3.5 text-[#90B800]" aria-hidden="true" />
                <span>Local Service Coverage</span>
              </div>
              <h3
                id="areas-heading"
                className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Pest Control in Mumbai:{" "}
                <span className="text-[#E1E100]">Areas We Serve</span>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                Our local technicians cover South Mumbai, Western Suburbs, Eastern Suburbs, Thane,
                Navi Mumbai, Mira Road–Vasai–Virar, and Pune. Select your locality below for
                area-specific pest control details.
              </p>
            </div>

            <Link
              href="/pest-control-service-areas"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E1E100] px-6 py-3 text-sm font-extrabold text-[#063B00] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <span>See All Service Areas</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => (
              <div
                key={group.region}
                className="rounded-2xl border border-[#90B800]/20 bg-[#266210]/35 p-5"
              >
                <h4 className="mb-4 flex items-center gap-2 border-b border-[#90B800]/20 pb-2.5 text-sm font-extrabold uppercase tracking-wider text-[#E1E100]">
                  <MapPin className="h-4 w-4 text-[#90B800]" aria-hidden="true" />
                  <span>Pest control in {group.region}</span>
                </h4>
                <ul className="space-y-2">
                  {group.links.map((area) => (
                    <li key={area.href}>
                      <Link
                        href={area.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-[#E1E100]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#90B800] transition-colors group-hover:bg-[#E1E100]"
                        />
                        <span>Pest control in {area.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}