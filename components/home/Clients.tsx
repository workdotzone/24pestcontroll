import { Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import type { ClientLogo } from "@/lib/data";

const CLIENT_SECTORS = [
  "Housing Societies",
  "Corporate Offices",
  "Hotels & Restaurants",
  "Hospitals & Clinics",
  "Warehouses & Retail",
];

export default function Clients({
  clients,
  heading = "Trusted by Businesses & Societies Across Mumbai",
}: {
  clients: ClientLogo[];
  heading?: string;
}) {
  if (!clients.length) return null;
  const animate = clients.length >= 6;

  const renderLogo = (client: ClientLogo, key: string, hidden = false, index = 0) => (
    <li
      key={key}
      aria-hidden={hidden || undefined}
      {...(!hidden && {
        itemProp: "itemListElement",
        itemScope: true,
        itemType: "https://schema.org/ListItem",
      })}
      className="group flex h-24 w-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#266210]/15 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#90B800] hover:shadow-[0_14px_30px_-12px_rgba(6,59,0,0.2)] md:h-28 md:w-52 md:p-5"
    >
      {!hidden ? (
        <>
          <meta itemProp="position" content={String(index + 1)} />
          <div
            itemProp="item"
            itemScope
            itemType="https://schema.org/Organization"
            className="relative h-full w-full"
          >
            <meta itemProp="name" content={client.name} />
            <SmartImage
              src={client.image}
              alt={`${client.name} — pest control client in Mumbai`}
              fill
              sizes="(max-width: 768px) 144px, 168px"
              loading="lazy"
              className="object-contain object-center transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </>
      ) : (
        <div className="relative h-full w-full">
          <SmartImage
            src={client.image}
            alt=""
            fill
            sizes="(max-width: 768px) 144px, 168px"
            loading="lazy"
            className="object-contain object-center transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
    </li>
  );

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      itemScope
      itemType="https://schema.org/ItemList"
      className="relative w-full overflow-hidden border-y border-[#266210]/15 bg-gradient-to-b from-white via-[#f7faf2] to-white py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-[#90B800]/10 blur-3xl"
      />

      <div className="relative mx-auto mb-12 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#90B800]/40 bg-[#063B00] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E1E100] shadow-sm">
          <Building2 className="h-3.5 w-3.5 text-[#90B800]" aria-hidden="true" />
          <span>Our Commercial &amp; Residential Partners</span>
        </div>

        <h2
          id="clients-heading"
          itemProp="name"
          className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-[#063B00] sm:text-3xl lg:text-4xl"
        >
          {heading}
        </h2>

        <p
          itemProp="description"
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#063B00]/75 sm:text-base"
        >
          From residential complexes to audit-ready commercial kitchens and corporate workspaces,{" "}
          <strong>24 Pest Control</strong> is trusted for scheduled AMC and odourless pest
          management across <strong>Mumbai, Thane, Navi Mumbai, and Pune</strong>.
        </p>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {CLIENT_SECTORS.map((sector) => (
            <li
              key={sector}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#266210]/15 bg-white px-3.5 py-1.5 text-xs font-bold text-[#063B00] shadow-xs"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-[#266210]" aria-hidden="true" />
              <span>{sector}</span>
            </li>
          ))}
        </ul>
      </div>

      {animate ? (
        <div className="relative py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#f9fcf5] via-[#f9fcf5]/85 to-transparent md:w-36"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#f9fcf5] via-[#f9fcf5]/85 to-transparent md:w-36"
          />
          <ul className="marquee flex w-max items-center gap-5 md:gap-8">
            {clients.map((client, idx) => renderLogo(client, `a-${client.id}`, false, idx))}
            {clients.map((client) => renderLogo(client, `b-${client.id}`, true))}
          </ul>
        </div>
      ) : (
        <ul className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-5 px-4 sm:px-6 md:gap-7">
          {clients.map((client, idx) => renderLogo(client, client.id, false, idx))}
        </ul>
      )}

      <div className="relative mx-auto mt-10 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#266210]/10 px-4 py-2 text-xs font-semibold text-[#063B00]">
          <ShieldCheck className="h-4 w-4 text-[#266210]" aria-hidden="true" />
          <span>100% Govt.-Approved Chemicals • Audit Documentation Available for AMC Clients</span>
        </p>
      </div>
    </section>
  );
}